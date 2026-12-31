import { UI_COPY } from '../data/editorialContent';
import {
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY,
  type LanguageCode,
} from '../utils/jakartaTime';

interface WhatsAppFloatingButtonProps {
  lang: LanguageCode;
}

export function WhatsAppFloatingButton({ lang }: WhatsAppFloatingButtonProps) {
  const copy = UI_COPY[lang];
  const href = buildWhatsAppUrl(copy.generalWhatsAppMessage);
  const label =
    lang === 'id'
      ? `Hubungi WhatsApp resmi Mazaya Home Spa (${WHATSAPP_DISPLAY})`
      : `Chat with Mazaya Home Spa on official WhatsApp (${WHATSAPP_DISPLAY})`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-testid="whatsapp-floating-btn"
      className="fixed right-4 md:right-6 bottom-[76px] md:bottom-6 z-40 group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-full p-3.5 sm:px-4 sm:py-3 shadow-lg shadow-stone-950/20 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 dark:focus-visible:outline-amber-300"
    >
      {/* Official WhatsApp Messenger vector mark */}
      <svg
        viewBox="0 0 32 32"
        className="w-7 h-7 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.348.613 4.64 1.778 6.66L2.667 29.333l6.835-1.792a13.28 13.28 0 0 0 6.502 1.703h.005c7.362 0 13.324-5.973 13.324-13.336 0-3.562-1.387-6.912-3.904-9.43a13.248 13.248 0 0 0-9.425-3.811Zm0 24.337h-.004a11.07 11.07 0 0 1-5.647-1.547l-.405-.24-4.057 1.064 1.083-3.954-.264-.42a11.045 11.045 0 0 1-1.694-5.903c0-6.112 4.974-11.086 11.088-11.086 2.961 0 5.744 1.154 7.837 3.248a11.015 11.015 0 0 1 3.244 7.839c0 6.113-4.974 11.089-11.181 11.089Zm6.08-8.303c-.333-.167-1.972-.973-2.278-1.084-.306-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.653-.991-.884-1.66-1.975-1.854-2.309-.195-.333-.021-.513.146-.68.15-.15.333-.389.5-.583.167-.195.222-.334.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.806-1.028-2.473-.271-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.306.333-1.167 1.14-1.167 2.779 0 1.639 1.195 3.223 1.361 3.445.167.222 2.351 3.591 5.695 5.035.796.344 1.417.549 1.901.703.799.254 1.526.218 2.101.132.641-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389Z" />
      </svg>
      <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
        WhatsApp · {WHATSAPP_DISPLAY}
      </span>
    </a>
  );
}
