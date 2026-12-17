import { BorrowingRecord, BorrowingStatus } from '../types/library';
import { downloadCsv, formatRupees } from '../utils/formatters';
import { StatusTag } from './StatusTag';

interface BorrowingPanelProps {
  borrowings: BorrowingRecord[];
  searchQuery: string;
  statusFilter: 'All' | BorrowingStatus | 'Active';
  onStatusFilterChange: (filter: 'All' | BorrowingStatus | 'Active') => void;
  onOpenIssueBook: () => void;
  onMarkReturned: (recordId: string) => void;
}

export function BorrowingPanel({
  borrowings,
  searchQuery,
  statusFilter,
  onStatusFilterChange,
  onOpenIssueBook,
  onMarkReturned,
}: BorrowingPanelProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = borrowings.filter((record) => {
    const matchesStatus =
      statusFilter === 'All'
        ? true
        : statusFilter === 'Active'
        ? record.status !== 'Returned'
        : record.status === statusFilter;

    const matchesQuery =
      !normalizedQuery ||
      record.studentName.toLowerCase().includes(normalizedQuery) ||
      record.rollNumber.toLowerCase().includes(normalizedQuery) ||
      record.bookTitle.toLowerCase().includes(normalizedQuery);

    return matchesStatus && matchesQuery;
  });

  const handleExport = () => {
    const header = [
      'Student Name',
      'Roll Number',
      'Book Title',
      'Issue Date',
      'Due Date',
      'Return Date',
      'Fine (INR)',
      'Status',
    ];
    const rows = filtered.map((r) => [
      r.studentName,
      r.rollNumber,
      r.bookTitle,
      r.issueDate,
      r.dueDate,
      r.returnDate ?? 'Pending',
      String(r.fineAmount),
      r.status,
    ]);
    downloadCsv('accesslib-borrowing-records.csv', [header, ...rows]);
  };

  return (
    <div
      role="tabpanel"
      id="panel-borrowing"
      aria-labelledby="tab-borrowing"
      tabIndex={0}
      className="pt-gutter-lg flex flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-[18px] font-semibold leading-[24px] text-light-primary dark:text-dark-primary">
            Borrowing &amp; Return Records
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Track issue dates, due dates (DD-MM-YYYY), and overdue fines in ₹
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-gutter-xs min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span
              className="material-symbols-outlined text-[18px]"
              aria-hidden="true"
            >
              download
            </span>
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={onOpenIssueBook}
            className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              swap_horiz
            </span>
            <span>Issue Book</span>
          </button>
        </div>
      </div>

      {/* Status Filter Strip */}
      <div
        role="group"
        aria-label="Filter borrowing records by status"
        className="flex flex-wrap items-center gap-gutter-xs bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xs"
      >
        {(
          [
            { id: 'All', label: 'All Records' },
            { id: 'Active', label: 'Pending Returns' },
            { id: 'Borrowed', label: 'Borrowed' },
            { id: 'Overdue', label: 'Overdue' },
            { id: 'Returned', label: 'Returned' },
          ] as const
        ).map((item) => {
          const active = statusFilter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onStatusFilterChange(item.id)}
              aria-pressed={active}
              className={`min-h-[40px] px-gutter-md py-gutter-xs rounded font-label text-[13px] font-semibold whitespace-nowrap ${
                active
                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl text-center">
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No borrowing records match this filter.
          </p>
        </div>
      ) : (
        <>
          {/* Desktop & Tablet Table */}
          <div className="hidden md:block bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Borrowing records with issue date, due date, return date, fine
                in rupees, and borrowing status
              </caption>
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Student &amp; Book
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Issue Date
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Due Date
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Return Date
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Fine (₹)
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary text-right"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {filtered.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-light-surface-container-low/50 dark:hover:bg-dark-surface-container/50"
                  >
                    <td className="px-gutter-md py-gutter-md">
                      <p className="font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary">
                        {record.studentName}
                      </p>
                      <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {record.bookTitle}
                      </p>
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-[14px] tabular-nums whitespace-nowrap">
                      {record.issueDate}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-[14px] tabular-nums whitespace-nowrap">
                      {record.dueDate}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                      {record.returnDate ?? 'Pending'}
                    </td>
                    <td
                      className={`px-gutter-md py-gutter-md font-label text-[14px] font-semibold tabular-nums whitespace-nowrap ${
                        record.fineAmount > 0 && !record.finePaid
                          ? 'text-light-error dark:text-dark-error'
                          : 'text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {formatRupees(record.fineAmount, true)}
                    </td>
                    <td className="px-gutter-md py-gutter-md">
                      {record.status === 'Returned' && (
                        <StatusTag
                          variant="success"
                          icon="check_circle"
                          label="Returned"
                        />
                      )}
                      {record.status === 'Borrowed' && (
                        <StatusTag
                          variant="warning"
                          icon="schedule"
                          label="Borrowed"
                        />
                      )}
                      {record.status === 'Overdue' && (
                        <StatusTag
                          variant="error"
                          icon="warning"
                          label="Overdue"
                        />
                      )}
                    </td>
                    <td className="px-gutter-md py-gutter-md text-right">
                      {record.status !== 'Returned' ? (
                        <button
                          type="button"
                          onClick={() => onMarkReturned(record.id)}
                          className="inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-md py-gutter-xs rounded border border-light-secondary dark:border-dark-secondary text-light-secondary dark:text-dark-secondary hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container font-label text-[13px] font-semibold whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        >
                          <span
                            className="material-symbols-outlined text-[18px]"
                            aria-hidden="true"
                          >
                            assignment_return
                          </span>
                          <span>
                            {record.fineAmount > 0
                              ? 'Return & Settle Fine'
                              : 'Mark Returned'}
                          </span>
                        </button>
                      ) : (
                        <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          Completed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden flex flex-col gap-gutter-sm">
            {filtered.map((record) => (
              <article
                key={record.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
                      {record.studentName}
                    </h3>
                    <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {record.bookTitle}
                    </p>
                  </div>
                  {record.status === 'Returned' && (
                    <StatusTag
                      variant="success"
                      icon="check_circle"
                      label="Returned"
                    />
                  )}
                  {record.status === 'Borrowed' && (
                    <StatusTag
                      variant="warning"
                      icon="schedule"
                      label="Borrowed"
                    />
                  )}
                  {record.status === 'Overdue' && (
                    <StatusTag variant="error" icon="warning" label="Overdue" />
                  )}
                </div>

                <div className="grid grid-cols-2 gap-gutter-xs text-[13px] pt-gutter-xs tabular-nums">
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Issued: {record.issueDate}
                  </span>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Due: {record.dueDate}
                  </span>
                  <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Returned: {record.returnDate ?? 'Pending'}
                  </span>
                  <span
                    className={`font-semibold ${
                      record.fineAmount > 0 && !record.finePaid
                        ? 'text-light-error dark:text-dark-error'
                        : 'text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    Fine: {formatRupees(record.fineAmount, true)}
                  </span>
                </div>

                {record.status !== 'Returned' && (
                  <button
                    type="button"
                    onClick={() => onMarkReturned(record.id)}
                    className="mt-gutter-xs w-full min-h-[44px] px-gutter-md rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold"
                  >
                    {record.fineAmount > 0
                      ? 'Return & Settle Fine'
                      : 'Mark Returned'}
                  </button>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
