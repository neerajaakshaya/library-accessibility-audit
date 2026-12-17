import { NavSection } from '../types/library';

interface SidebarNavProps {
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  overdueCount: number;
}

export const NAV_ITEMS: {
  id: NavSection;
  label: string;
  icon: string;
}[] = [
  { id: 'overview', label: 'Dashboard', icon: 'dashboard' },
  { id: 'books', label: 'Books', icon: 'menu_book' },
  { id: 'students', label: 'Students', icon: 'school' },
  { id: 'borrowing', label: 'Borrowing Records', icon: 'swap_horiz' },
  { id: 'returns', label: 'Returns', icon: 'assignment_return' },
  { id: 'reports', label: 'Reports', icon: 'bar_chart' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export function SidebarNav({
  activeSection,
  onSelectSection,
  overdueCount,
}: SidebarNavProps) {
  return (
    <aside
      aria-label="Primary navigation"
      className="hidden lg:flex w-[256px] shrink-0 bg-light-primary text-light-on-primary min-h-screen flex-col border-r border-light-primary-container"
    >
      <div className="px-gutter-lg py-gutter-lg border-b border-light-primary-container">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-[36px] h-[36px] rounded bg-light-secondary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-light-on-secondary text-[22px]"
              aria-hidden="true"
            >
              local_library
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-headline text-[16px] font-semibold leading-[22px] text-light-on-primary whitespace-nowrap">
              AccessLib India
            </p>
            <p className="font-body text-[12px] leading-[16px] text-light-on-primary-container">
              Inclusive LMS
            </p>
          </div>
        </div>
      </div>

      <nav
        aria-label="Library sections"
        className="flex-1 p-gutter-md flex flex-col gap-gutter-xs"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSection(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full text-left flex items-center justify-between gap-gutter-sm min-h-[44px] px-gutter-md py-gutter-sm rounded font-label text-[14px] font-semibold leading-[20px] transition-colors duration-100 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary ${
                isActive
                  ? 'bg-light-secondary text-light-on-secondary'
                  : 'text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary'
              }`}
            >
              <span className="flex items-center gap-gutter-sm min-w-0">
                <span
                  className="material-symbols-outlined text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {item.id === 'returns' && overdueCount > 0 && (
                <span className="font-mono text-[11px] font-semibold tabular-nums px-1.5 py-0.5 rounded bg-light-error-container text-light-on-error-container">
                  {overdueCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-gutter-md border-t border-light-primary-container">
        <div className="p-gutter-sm rounded bg-light-primary-container">
          <p className="font-label text-[12px] font-semibold leading-[16px] text-light-on-primary">
            Anna University Central Library
          </p>
          <p className="font-body text-[12px] leading-[16px] text-light-on-primary-container mt-0.5">
            WCAG 2.2 AA Verified
          </p>
        </div>
      </div>
    </aside>
  );
}
