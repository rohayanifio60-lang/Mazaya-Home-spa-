import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Clock, PhoneCall, ShieldCheck } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type JakartaTimeInfo,
  type LanguageCode,
} from '../utils/jakartaTime';

interface InternationalDispatchProps {
  lang: LanguageCode;
  jakartaTime: JakartaTimeInfo;
}

export function InternationalDispatch({
  lang,
  jakartaTime,
}: InternationalDispatchProps) {
  const copy = UI_COPY[lang];
  const intl = copy.internationalSection;
  const contact = copy.contactSection;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const waHref = buildWhatsAppUrl(copy.generalWhatsAppMessage);

  return (
    <>
      {/* Editorial Dispatch Columns for International & Local Guests */}
      <section
        id="dispatch"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-stone-300 dark:border-stone-800"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 mb-2">
            {intl.sectionKicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
            {intl.sectionTitle}
          </h2>
          <p className="mt-3 text-base text-stone-700 dark:text-stone-300 leading-relaxed">
            {intl.sectionDeck}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-stone-200 dark:border-stone-800">
          {intl.columns.map((col) => (
            <div key={col.index} className="flex flex-col">
              <div className="flex items-baseline gap-2 text-xs text-stone-500 dark:text-stone-400 mb-2">
                <span className="font-serif text-lg font-semibold text-amber-800 dark:text-amber-400">
                  {col.index}
                </span>
                <span className="uppercase tracking-wider font-semibold">
                  {col.kicker}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-stone-950 dark:text-stone-50 leading-snug">
                {col.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-stone-700 dark:text-stone-300">
                {col.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Standards & Editorial Guest FAQ */}
      <section
        id="standards"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-stone-300 dark:border-stone-800"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 mb-2">
              {copy.nav.standards}
            </p>
            <h2 className="font-serif text-3xl font-semibold text-stone-950 dark:text-stone-50 text-balance">
              {intl.faqTitle}
            </h2>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              {jakartaTime.periodLabel} · {jakartaTime.formattedTime} WIB
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
            {intl.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left min-h-[52px]"
                  >
                    <span className="font-serif text-lg sm:text-xl font-semibold text-stone-900 dark:text-stone-100">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-stone-500 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-[15px] leading-[1.7] text-stone-700 dark:text-stone-300 max-w-prose">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / Direct WhatsApp Reservation Desk */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        <div className="bg-white dark:bg-[#181715] border border-stone-200 dark:border-stone-800 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800 dark:text-amber-400 mb-2">
              {contact.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-950 dark:text-stone-50 text-balance">
              {contact.title}
            </h2>
            <p className="mt-3 text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
              {contact.description}
            </p>

            <div className="mt-6">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#25D366] hover:bg-[#1ebe5d] text-white transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{contact.directChatButton}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="lg:col-span-5 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 text-sm">
            <div className="py-3.5 flex items-start justify-between gap-4">
              <dt className="text-stone-500 dark:text-stone-400 font-medium">
                {contact.whatsappLabel}
              </dt>
              <dd className="font-mono font-medium text-stone-900 dark:text-stone-100 tabular-nums text-right">
                {WHATSAPP_DISPLAY}
              </dd>
            </div>
            <div className="py-3.5 flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400 font-medium">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{contact.hoursLabel}</span>
              </dt>
              <dd className="text-stone-900 dark:text-stone-100 font-medium text-right">
                {contact.hoursValue}
              </dd>
            </div>
            <div className="py-3.5 flex items-start justify-between gap-4">
              <dt className="inline-flex items-center gap-1.5 text-stone-500 dark:text-stone-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{contact.serviceModeLabel}</span>
              </dt>
              <dd className="text-stone-900 dark:text-stone-100 font-medium text-right">
                {contact.serviceModeValue}
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
