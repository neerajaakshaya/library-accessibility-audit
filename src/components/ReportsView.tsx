import { Book, BookLanguage, BorrowingRecord, Student } from '../types/library';
import { downloadCsv, formatRupees } from '../utils/formatters';

interface ReportsViewProps {
  books: Book[];
  students: Student[];
  borrowings: BorrowingRecord[];
  pendingFinesTotal: number;
}

const LANGUAGES: BookLanguage[] = ['English', 'Hindi', 'Tamil', 'Marathi'];

export function ReportsView({
  books,
  students,
  borrowings,
  pendingFinesTotal,
}: ReportsViewProps) {
  const totalCatalogCopies = books.reduce((s, b) => s + b.totalCopies, 0);
  const assistiveTitles = books.filter(
    (b) => b.format !== 'Print'
  ).length;
  const collectedFines = borrowings
    .filter((b) => b.finePaid && b.fineAmount > 0)
    .reduce((s, b) => s + b.fineAmount, 0);

  const handleExportReport = () => {
    const rows: string[][] = [
      ['AccessLib India — Anna University Central Library Report', 'Academic Term 2026-27'],
      [],
      ['Language', 'Catalog Titles', 'Total Copies', 'Available Copies'],
      ...LANGUAGES.map((lang) => {
        const subset = books.filter((b) => b.language === lang);
        return [
          lang,
          String(subset.length),
          String(subset.reduce((s, b) => s + b.totalCopies, 0)),
          String(subset.reduce((s, b) => s + b.availableCopies, 0)),
        ];
      }),
    ];
    downloadCsv('accesslib-library-report.csv', rows);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-[20px] font-semibold text-light-primary dark:text-dark-primary">
            Institutional Circulation &amp; Accessibility Reports
          </h2>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Language distribution, inclusive format holdings, and fine reconciliation
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportReport}
          className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            download
          </span>
          <span>Download Report CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
          <p className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Accessible Format Titles
          </p>
          <p className="font-headline text-[28px] font-bold text-light-primary dark:text-dark-primary tabular-nums mt-1">
            {assistiveTitles} / {books.length}
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Braille, DAISY Audio, Large Print &amp; EPUB
          </p>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
          <p className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Assistive-Tech Members Enrolled
          </p>
          <p className="font-headline text-[28px] font-bold text-light-primary dark:text-dark-primary tabular-nums mt-1">
            {students.filter((s) => s.assistiveMember).length}
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
            Active sample directory members
          </p>
        </article>

        <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
          <p className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Overdue Fine Ledger
          </p>
          <p className="font-headline text-[28px] font-bold text-light-error dark:text-dark-error tabular-nums mt-1">
            {formatRupees(pendingFinesTotal)}
          </p>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 tabular-nums">
            Settled this session: {formatRupees(collectedFines)}
          </p>
        </article>
      </div>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <h3 className="font-title text-[16px] font-semibold text-light-primary dark:text-dark-primary">
          Holdings by Language
        </h3>
        <div className="flex flex-col gap-gutter-md">
          {LANGUAGES.map((lang) => {
            const subset = books.filter((b) => b.language === lang);
            const copies = subset.reduce((s, b) => s + b.totalCopies, 0);
            const pct =
              totalCatalogCopies > 0
                ? Math.round((copies / totalCatalogCopies) * 100)
                : 0;

            return (
              <div key={lang} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="font-label font-semibold text-light-primary dark:text-dark-primary">
                    {lang}
                  </span>
                  <span className="font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {subset.length} {subset.length === 1 ? 'title' : 'titles'} ·{' '}
                    {copies} copies ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full bg-light-secondary dark:bg-dark-secondary rounded"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
