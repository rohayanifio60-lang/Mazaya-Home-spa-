import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { UI_COPY, type TreatmentArticle } from '../data/editorialContent';
import { TREATMENT_IMAGES } from '../data/treatmentMedia';
import { buildWhatsAppUrl, type LanguageCode } from '../utils/jakartaTime';

interface ArticleReaderModalProps {
  article: TreatmentArticle | null;
  lang: LanguageCode;
  onClose: () => void;
}

export function ArticleReaderModal({
  article,
  lang,
  onClose,
}: ArticleReaderModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [article, onClose]);

  if (!article) return null;

  const copy = UI_COPY[lang];
  const waHref = buildWhatsAppUrl(article.whatsappMessage[lang]);
  const imageSrc = TREATMENT_IMAGES[article.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#fbf9f5] dark:bg-[#171614] text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400">
              {article.kicker[lang]}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-stone-500 dark:text-stone-400">
              <span>{article.byline[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime[lang]}</span>
              <span aria-hidden="true">·</span>
              <span>{article.therapistAvailability[lang]}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={copy.ctaCloseArticle}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="article-modal-title"
          className="mt-5 font-serif text-3xl sm:text-4xl font-semibold leading-tight text-stone-950 dark:text-stone-50 text-balance"
        >
          {article.title[lang]} — {article.headline[lang]}
        </h2>

        <div className="mt-5 aspect-[16/9] w-full bg-stone-200 dark:bg-stone-800 overflow-hidden border border-stone-200 dark:border-stone-800">
          <img
            src={imageSrc}
            alt={article.figureCaption[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <p className="mt-2 text-xs font-serif italic text-stone-500 dark:text-stone-400">
          {article.figureCaption[lang]}
        </p>

        <div className="mt-6 space-y-4 max-w-prose text-base leading-[1.8] text-stone-800 dark:text-stone-200">
          {article.longParagraphs[lang].map((para, idx) => (
            <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
              {para}
            </p>
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-stone-200 dark:border-stone-800">
          <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
            {article.ritualNotes[lang].map((note, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 mt-0.5 text-amber-800 dark:text-amber-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 pt-5 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-stone-950 text-stone-50 dark:bg-amber-300 dark:text-stone-950 hover:bg-stone-800 dark:hover:bg-amber-200 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <span>{copy.ctaBookThisTreatment}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3 text-xs font-semibold border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400 transition-colors min-h-[44px]"
          >
            {copy.ctaCloseArticle}
          </button>
        </div>
      </div>
    </div>
  );
}
