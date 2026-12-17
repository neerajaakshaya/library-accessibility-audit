import { useEffect, useRef } from 'react';
import { NavSection } from '../types/library';
import { NAV_ITEMS } from './SidebarNav';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  overdueCount: number;
}

export function NavigationDrawer({
  isOpen,
  onClose,
  activeSection,
  onSelectSection,
  overdueCount,
}: NavigationDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      id="responsive-nav-drawer"
      aria-labelledby="drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-0 h-full max-h-screen w-[280px] bg-light-primary text-light-on-primary p-0 border-r border-light-primary-container"
    >
      <div className="flex flex-col h-full">
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-primary-container">
          <div className="flex items-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[22px]"
              aria-hidden="true"
            >
              local_library
            </span>
            <h2
              id="drawer-title"
              className="font-title text-[18px] font-semibold text-light-on-primary"
            >
              AccessLib India
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
          >
            <span
              className="material-symbols-outlined text-[24px]"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </header>

        <nav
          aria-label="Mobile and tablet navigation"
          className="flex-1 p-gutter-md flex flex-col gap-gutter-xs overflow-y-auto"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onClose();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left flex items-center justify-between gap-gutter-sm min-h-[44px] px-gutter-md rounded font-label text-[14px] font-semibold whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary ${
                  isActive
                    ? 'bg-light-secondary text-light-on-secondary'
                    : 'text-light-on-primary-container hover:bg-light-primary-container hover:text-light-on-primary'
                }`}
              >
                <span className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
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
            <p className="font-label text-[12px] font-semibold text-light-on-primary">
              Dr. Kavita Subramanian
            </p>
            <p className="font-body text-[12px] text-light-on-primary-container">
              Chief Librarian · WCAG 2.2 AA
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
