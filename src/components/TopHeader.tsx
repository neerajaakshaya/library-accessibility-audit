interface TopHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenAddBook: () => void;
  onOpenDrawer: () => void;
  isDrawerOpen: boolean;
  pageTitle: string;
}

export function TopHeader({
  searchQuery,
  onSearchChange,
  onOpenAddBook,
  onOpenDrawer,
  isDrawerOpen,
  pageTitle,
}: TopHeaderProps) {
  return (
    <>
      {/* Desktop Header */}
      <header className="hidden lg:flex bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant px-gutter-lg py-gutter-md items-center justify-between gap-gutter-md">
        <div className="min-w-0">
          <h1 className="font-headline text-[22px] font-semibold leading-[28px] text-light-primary dark:text-dark-primary text-balance">
            {pageTitle}
          </h1>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant text-balance">
            Academic Term 2026–27 · Accessible Campus Portal
          </p>
        </div>

        <div className="flex items-center gap-gutter-md shrink-0">
          <div className="relative">
            <label htmlFor="global-search" className="sr-only">
              Search books, students, or ISBN
            </label>
            <span
              className="material-symbols-outlined text-[20px] text-light-outline dark:text-dark-outline absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="global-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, roll no., or ISBN"
              className="min-h-[44px] w-[240px] pl-[44px] pr-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] placeholder:text-light-outline dark:placeholder:text-dark-outline focus:border-light-secondary dark:focus:border-dark-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={onOpenAddBook}
            className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring transition-colors duration-100"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              add
            </span>
            <span>Add Book</span>
          </button>

          <div className="flex items-center gap-gutter-sm pl-gutter-md border-l border-light-outline-variant dark:border-dark-outline-variant shrink-0">
            <div
              className="w-[40px] h-[40px] rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center font-label text-[14px] font-semibold"
              aria-hidden="true"
            >
              KS
            </div>
            <div>
              <p className="font-label text-[13px] font-semibold leading-[18px] text-light-primary dark:text-dark-primary whitespace-nowrap">
                Dr. Kavita Subramanian
              </p>
              <p className="font-body text-[12px] leading-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Chief Librarian
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Tablet & Mobile Header */}
      <header className="lg:hidden bg-light-primary text-light-on-primary px-gutter-md sm:px-gutter-lg py-gutter-sm sm:py-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="responsive-nav-drawer"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded bg-light-primary-container text-light-on-primary hover:bg-light-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary shrink-0"
          >
            <span
              className="material-symbols-outlined text-[24px]"
              aria-hidden="true"
            >
              menu
            </span>
          </button>

          <div className="flex items-center gap-gutter-sm min-w-0">
            <span
              className="material-symbols-outlined text-[24px] hidden sm:inline-block shrink-0"
              aria-hidden="true"
            >
              local_library
            </span>
            <div className="min-w-0">
              <h1 className="font-headline text-[16px] sm:text-[18px] font-semibold leading-[22px] sm:leading-[24px] text-light-on-primary truncate">
                AccessLib India
              </h1>
              <p className="font-body text-[12px] leading-[16px] text-light-on-primary-container truncate">
                Anna University Central Library
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenAddBook}
          aria-label="Add new book"
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[44px] min-w-[44px] sm:px-gutter-md py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary"
        >
          <span
            className="material-symbols-outlined text-[22px] sm:text-[20px]"
            aria-hidden="true"
          >
            add
          </span>
          <span className="hidden sm:inline">Add Book</span>
        </button>
      </header>
    </>
  );
}
