import { BookOpen, Leaf, Newspaper, PhoneCall } from 'lucide-react';
import { UI_COPY } from '../data/editorialContent';
import type { LanguageCode } from '../utils/jakartaTime';

export type MobileNavTab = 'front-page' | 'treatments' | 'dispatch' | 'contact';

interface MobileBottomNavProps {
  lang: LanguageCode;
  activeTab: MobileNavTab;
  onSelectTab: (tab: MobileNavTab) => void;
}

export function MobileBottomNav({
  lang,
  activeTab,
  onSelectTab,
}: MobileBottomNavProps) {
  const copy = UI_COPY[lang];

  const tabs: Array<{
    id: MobileNavTab;
    label: string;
    Icon: typeof Newspaper;
  }> = [
    { id: 'front-page', label: copy.nav.home, Icon: Newspaper },
    { id: 'treatments', label: copy.nav.services, Icon: Leaf },
    { id: 'dispatch', label: copy.nav.journal, Icon: BookOpen },
    { id: 'contact', label: copy.nav.contact, Icon: PhoneCall },
  ];

  const handleNavigate = (tabId: MobileNavTab) => {
    onSelectTab(tabId);
    const target = document.getElementById(tabId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label={lang === 'id' ? 'Navigasi seluler bawah' : 'Mobile bottom navigation'}
      data-testid="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] bg-[#fbf9f5]/95 dark:bg-[#171614]/95 backdrop-blur-md border-t border-stone-300 dark:border-stone-800 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-4 h-full">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] px-1 transition-colors ${
                isActive
                  ? 'text-amber-900 dark:text-amber-300 font-semibold'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-amber-800 dark:bg-amber-300 rounded-b"
                />
              )}
              <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span className="text-[11px] leading-tight truncate max-w-full whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
