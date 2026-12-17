import { useState } from 'react';
import {
  BorrowingRecord,
  MonthlyVolume,
  WorkspaceTab,
} from '../types/library';
import { formatRupees } from '../utils/formatters';
import { StatusTag } from './StatusTag';

interface OverviewPanelProps {
  totalBooksCount: number;
  registeredStudentsCount: number;
  assistiveMembersCount: number;
  booksBorrowedCount: number;
  overdueReturnsCount: number;
  pendingFinesTotal: number;
  monthlyData: MonthlyVolume[];
  recentActivities: BorrowingRecord[];
  searchQuery: string;
  onNavigateTab: (tab: WorkspaceTab) => void;
}

export function OverviewPanel({
  totalBooksCount,
  registeredStudentsCount,
  assistiveMembersCount,
  booksBorrowedCount,
  overdueReturnsCount,
  pendingFinesTotal,
  monthlyData,
  recentActivities,
  searchQuery,
  onNavigateTab,
}: OverviewPanelProps) {
  const [selectedMonth, setSelectedMonth] = useState<string>('Dec');
  const [showChartTable, setShowChartTable] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredActivities = normalizedQuery
    ? recentActivities.filter(
        (item) =>
          item.studentName.toLowerCase().includes(normalizedQuery) ||
          item.rollNumber.toLowerCase().includes(normalizedQuery) ||
          item.bookTitle.toLowerCase().includes(normalizedQuery) ||
          item.status.toLowerCase().includes(normalizedQuery)
      )
    : recentActivities;

  const maxChartValue = Math.max(...monthlyData.map((d) => d.count), 1);
  const selectedMonthDetail =
    monthlyData.find((m) => m.month === selectedMonth) ??
    monthlyData[monthlyData.length - 1];

  return (
    <div
      role="tabpanel"
      id="panel-overview"
      aria-labelledby="tab-overview"
      tabIndex={0}
      className="pt-gutter-lg flex flex-col gap-gutter-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      {/* KPI Strip */}
      <section aria-labelledby="kpi-heading">
        <h2 id="kpi-heading" className="sr-only">
          Key Library Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm sm:gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onNavigateTab('books')}
            className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex sm:flex-col items-center sm:items-stretch justify-between gap-gutter-sm hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <div className="flex flex-col gap-gutter-xs sm:gap-gutter-sm w-full">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Total Books
                </h3>
                <span
                  className="hidden sm:inline-block material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[22px]"
                  aria-hidden="true"
                >
                  menu_book
                </span>
              </div>
              <p className="font-headline text-[28px] font-bold leading-[36px] tracking-[-0.25px] text-light-primary dark:text-dark-primary tabular-nums">
                {totalBooksCount.toLocaleString('en-IN')}
              </p>
              <p className="hidden sm:block font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                English, Hindi, Tamil &amp; Marathi
              </p>
            </div>
            <span
              className="sm:hidden material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[28px] shrink-0"
              aria-hidden="true"
            >
              menu_book
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('students')}
            className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex sm:flex-col items-center sm:items-stretch justify-between gap-gutter-sm hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <div className="flex flex-col gap-gutter-xs sm:gap-gutter-sm w-full">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Registered Students
                </h3>
                <span
                  className="hidden sm:inline-block material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[22px]"
                  aria-hidden="true"
                >
                  school
                </span>
              </div>
              <p className="font-headline text-[28px] font-bold leading-[36px] tracking-[-0.25px] text-light-primary dark:text-dark-primary tabular-nums">
                {registeredStudentsCount.toLocaleString('en-IN')}
              </p>
              <p className="hidden sm:block font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {assistiveMembersCount.toLocaleString('en-IN')} assistive-tech members
              </p>
            </div>
            <span
              className="sm:hidden material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[28px] shrink-0"
              aria-hidden="true"
            >
              school
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('borrowing')}
            className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex sm:flex-col items-center sm:items-stretch justify-between gap-gutter-sm hover:border-light-secondary dark:hover:border-dark-secondary transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <div className="flex flex-col gap-gutter-xs sm:gap-gutter-sm w-full">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Books Borrowed
                </h3>
                <span
                  className="hidden sm:inline-block material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[22px]"
                  aria-hidden="true"
                >
                  swap_horiz
                </span>
              </div>
              <p className="font-headline text-[28px] font-bold leading-[36px] tracking-[-0.25px] text-light-primary dark:text-dark-primary tabular-nums">
                {booksBorrowedCount.toLocaleString('en-IN')}
              </p>
              <p className="hidden sm:block font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Active 14-day circulation
              </p>
            </div>
            <span
              className="sm:hidden material-symbols-outlined text-light-secondary dark:text-dark-secondary text-[28px] shrink-0"
              aria-hidden="true"
            >
              swap_horiz
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('borrowing')}
            className="text-left h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex sm:flex-col items-center sm:items-stretch justify-between gap-gutter-sm hover:border-light-error dark:hover:border-dark-error transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <div className="flex flex-col gap-gutter-xs sm:gap-gutter-sm w-full">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-[13px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Overdue Returns
                </h3>
                <span
                  className="hidden sm:inline-block material-symbols-outlined text-light-error dark:text-dark-error text-[22px]"
                  aria-hidden="true"
                >
                  warning
                </span>
              </div>
              <p className="font-headline text-[28px] font-bold leading-[36px] tracking-[-0.25px] text-light-error dark:text-dark-error tabular-nums">
                {overdueReturnsCount.toLocaleString('en-IN')}{' '}
                <span className="sm:hidden font-body text-[14px] font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  ({formatRupees(pendingFinesTotal)})
                </span>
              </p>
              <p className="hidden sm:block font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Total pending fines: {formatRupees(pendingFinesTotal)}
              </p>
            </div>
            <span
              className="sm:hidden material-symbols-outlined text-light-error dark:text-dark-error text-[28px] shrink-0"
              aria-hidden="true"
            >
              warning
            </span>
          </button>
        </div>
      </section>

      {/* Chart + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Monthly Borrowing Chart */}
        <section
          aria-labelledby="chart-heading"
          className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
        >
          <header className="flex flex-wrap items-start justify-between gap-gutter-sm">
            <div>
              <h2
                id="chart-heading"
                className="font-title text-[18px] font-semibold leading-[24px] text-light-primary dark:text-dark-primary"
              >
                Monthly Borrowing Chart
              </h2>
              <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Jul–Dec 2026 circulation volume
              </p>
            </div>

            <div className="flex items-center gap-gutter-xs">
              <StatusTag variant="info" icon="trending_up" label="+12% term" />
              <button
                type="button"
                onClick={() => setShowChartTable((prev) => !prev)}
                aria-expanded={showChartTable}
                className="min-h-[36px] px-gutter-sm py-gutter-xs rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring whitespace-nowrap"
              >
                {showChartTable ? 'Show Chart' : 'Data Table'}
              </button>
            </div>
          </header>

          {showChartTable ? (
            <div className="border border-light-outline-variant dark:border-dark-outline-variant rounded overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                  <tr>
                    <th className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary">
                      Month
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary text-right">
                      Print
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary text-right">
                      Assistive
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary text-right">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                  {monthlyData.map((row) => (
                    <tr key={row.month}>
                      <td className="px-gutter-md py-gutter-sm font-body text-[14px]">
                        {row.fullMonth}
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-mono text-[13px] text-right tabular-nums">
                        {row.printCount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-mono text-[13px] text-right tabular-nums">
                        {row.accessibleCount.toLocaleString('en-IN')}
                      </td>
                      <td className="px-gutter-md py-gutter-sm font-label text-[14px] font-semibold text-right tabular-nums text-light-primary dark:text-dark-primary">
                        {row.count.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="pt-gutter-sm">
              <div
                role="group"
                aria-label="Interactive monthly borrowing bar chart from July to December 2026"
                className="grid grid-cols-6 gap-gutter-sm items-end h-[200px] border-b border-light-outline-variant dark:border-dark-outline-variant pb-gutter-sm"
              >
                {monthlyData.map((item) => {
                  const isSelected = selectedMonth === item.month;
                  const heightPercent = Math.round(
                    (item.count / maxChartValue) * 92
                  );
                  const barColor =
                    item.month === 'Nov'
                      ? 'bg-light-primary dark:bg-dark-primary'
                      : item.month === 'Sep' || item.month === 'Dec'
                      ? 'bg-light-secondary dark:bg-dark-secondary'
                      : 'bg-light-tertiary dark:bg-dark-tertiary';

                  return (
                    <button
                      key={item.month}
                      type="button"
                      onClick={() => setSelectedMonth(item.month)}
                      aria-pressed={isSelected}
                      aria-label={`${item.fullMonth}: ${item.count.toLocaleString('en-IN')} books borrowed`}
                      className="group flex flex-col items-center gap-gutter-xs h-full justify-end rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <span
                        className={`font-label text-[12px] font-medium tabular-nums ${
                          isSelected
                            ? 'text-light-secondary dark:text-dark-secondary font-semibold'
                            : 'text-light-primary dark:text-dark-primary'
                        }`}
                      >
                        {item.count.toLocaleString('en-IN')}
                      </span>
                      <div
                        style={{ height: `${heightPercent}%` }}
                        className={`w-full max-w-[36px] rounded-t transition-opacity duration-100 ${barColor} ${
                          isSelected
                            ? 'ring-2 ring-focus-ring ring-offset-2 dark:ring-offset-dark-surface-container-low'
                            : 'opacity-90 group-hover:opacity-100'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-6 gap-gutter-sm pt-gutter-xs text-center">
                {monthlyData.map((item) => (
                  <span
                    key={item.month}
                    className={`font-label text-[12px] ${
                      selectedMonth === item.month
                        ? 'text-light-primary dark:text-dark-primary font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {item.month}
                  </span>
                ))}
              </div>

              <p
                aria-live="polite"
                className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
              >
                <span className="font-semibold text-light-primary dark:text-dark-primary">
                  {selectedMonthDetail.fullMonth}:
                </span>{' '}
                {selectedMonthDetail.count.toLocaleString('en-IN')} total loans ·{' '}
                {selectedMonthDetail.printCount.toLocaleString('en-IN')} print ·{' '}
                {selectedMonthDetail.accessibleCount.toLocaleString('en-IN')}{' '}
                Braille/DAISY/large-print
              </p>
            </div>
          )}
        </section>

        {/* Recent Library Activity */}
        <section
          aria-labelledby="activity-heading"
          className="lg:col-span-7 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md"
        >
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <h2
                id="activity-heading"
                className="font-title text-[18px] font-semibold leading-[24px] text-light-primary dark:text-dark-primary"
              >
                Recent Library Activity
              </h2>
              <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Latest circulation &amp; return transactions
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('borrowing')}
              className="min-h-[40px] px-gutter-sm py-gutter-xs rounded font-label text-[13px] font-semibold text-light-secondary dark:text-dark-secondary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring whitespace-nowrap"
            >
              View all records
            </button>
          </header>

          {filteredActivities.length === 0 ? (
            <div className="p-gutter-lg border border-dashed border-light-outline-variant dark:border-dark-outline-variant rounded text-center">
              <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No recent circulation activity matches "{searchQuery}".
              </p>
            </div>
          ) : (
            <>
              {/* Desktop & Tablet Table */}
              <div className="hidden sm:block border border-light-outline-variant dark:border-dark-outline-variant rounded overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <caption className="sr-only">
                    Recent library borrowing and return activity
                  </caption>
                  <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                    <tr>
                      <th
                        scope="col"
                        className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                      >
                        Student
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                      >
                        Book Title
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                      >
                        Date
                      </th>
                      <th
                        scope="col"
                        className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                      >
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                    {filteredActivities.slice(0, 5).map((record) => {
                      const displayDate =
                        record.status === 'Returned' && record.returnDate
                          ? record.returnDate
                          : record.status === 'Overdue'
                          ? record.dueDate
                          : record.issueDate;

                      return (
                        <tr
                          key={record.id}
                          className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60"
                        >
                          <td className="px-gutter-md py-gutter-sm">
                            <p className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                              {record.studentName}
                            </p>
                            <p className="font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                              {record.rollNumber}
                            </p>
                          </td>
                          <td className="px-gutter-md py-gutter-sm font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                            {record.bookTitle}
                          </td>
                          <td className="px-gutter-md py-gutter-sm font-body text-[14px] text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
                            {displayDate}
                          </td>
                          <td className="px-gutter-md py-gutter-sm">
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
                                label={`Overdue · ${formatRupees(record.fineAmount)}`}
                              />
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Activity Cards */}
              <div className="sm:hidden flex flex-col gap-gutter-sm">
                {filteredActivities.slice(0, 5).map((record) => {
                  const displayDate =
                    record.status === 'Returned' && record.returnDate
                      ? record.returnDate
                      : record.status === 'Overdue'
                      ? `Due ${record.dueDate}`
                      : record.issueDate;

                  return (
                    <div
                      key={record.id}
                      className="p-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs"
                    >
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary">
                          {record.studentName}
                        </span>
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
                            label={`Overdue · ${formatRupees(record.fineAmount)}`}
                          />
                        )}
                      </div>
                      <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {record.bookTitle} · {displayDate}
                      </p>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
