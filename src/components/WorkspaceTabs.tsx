import { KeyboardEvent, useRef } from 'react';
import { WorkspaceTab } from '../types/library';

interface WorkspaceTabsProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
}

const TABS: {
  id: WorkspaceTab;
  label: string;
  shortLabel: string;
  icon: string;
}[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: 'analytics' },
  {
    id: 'books',
    label: 'Book Management',
    shortLabel: 'Books',
    icon: 'menu_book',
  },
  {
    id: 'students',
    label: 'Student Directory',
    shortLabel: 'Students',
    icon: 'groups',
  },
  {
    id: 'borrowing',
    label: 'Borrowing & Fines (₹)',
    shortLabel: 'Borrowing (₹)',
    icon: 'receipt_long',
  },
];

export function WorkspaceTabs({ activeTab, onSelectTab }: WorkspaceTabsProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const targetTab = TABS[nextIdx];
      onSelectTab(targetTab.id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Library management views"
      className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-gutter-xs border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-xs sm:p-0 sm:px-gutter-md rounded-md sm:rounded-b-none"
    >
      {TABS.map((tab, idx) => {
        const selected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onSelectTab(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`inline-flex items-center justify-center sm:justify-start gap-gutter-xs sm:gap-gutter-sm min-h-[44px] px-gutter-sm sm:px-gutter-md py-gutter-xs sm:py-gutter-sm rounded sm:rounded-none sm:border-b-2 font-label text-[13px] sm:text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
              selected
                ? 'bg-light-secondary text-light-on-secondary sm:bg-transparent sm:border-light-secondary sm:text-light-secondary dark:sm:border-dark-secondary dark:sm:text-dark-secondary'
                : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            <span
              className="material-symbols-outlined text-[18px] sm:text-[20px] shrink-0"
              aria-hidden="true"
            >
              {tab.icon}
            </span>
            <span className="hidden md:inline">{tab.label}</span>
            <span className="md:hidden">{tab.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
