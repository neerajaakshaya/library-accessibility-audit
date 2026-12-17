import { useState } from 'react';
import { Book, BookLanguage } from '../types/library';
import { BookCover } from './BookCover';
import { StatusTag } from './StatusTag';

interface BooksPanelProps {
  books: Book[];
  searchQuery: string;
  onClearSearch: () => void;
  onOpenAddBook: () => void;
  onEditBook: (book: Book) => void;
  onDeleteBook: (book: Book) => void;
  onIssueBook: (book: Book) => void;
}

const LANGUAGES: ('All' | BookLanguage)[] = [
  'All',
  'English',
  'Hindi',
  'Tamil',
  'Marathi',
];

export function BooksPanel({
  books,
  searchQuery,
  onClearSearch,
  onOpenAddBook,
  onEditBook,
  onDeleteBook,
  onIssueBook,
}: BooksPanelProps) {
  const [languageFilter, setLanguageFilter] = useState<'All' | BookLanguage>(
    'All'
  );
  const [assistiveOnly, setAssistiveOnly] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesLang =
      languageFilter === 'All' || book.language === languageFilter;
    const matchesAssistive =
      !assistiveOnly ||
      book.format.toLowerCase().includes('braille') ||
      book.format.toLowerCase().includes('daisy') ||
      book.format.toLowerCase().includes('large') ||
      book.format.toLowerCase().includes('screen-reader');
    const matchesQuery =
      !normalizedQuery ||
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery) ||
      book.isbn.toLowerCase().includes(normalizedQuery) ||
      book.category.toLowerCase().includes(normalizedQuery) ||
      book.language.toLowerCase().includes(normalizedQuery);
    return matchesLang && matchesAssistive && matchesQuery;
  });

  const renderAvailability = (book: Book) => {
    if (book.overdueReturn && book.availableCopies === 0) {
      return (
        <StatusTag variant="error" icon="warning" label="Overdue Return" />
      );
    }
    if (book.availableCopies === 0) {
      return (
        <StatusTag
          variant="warning"
          icon="schedule"
          label={
            book.borrowedDueDate
              ? `Borrowed · Due ${book.borrowedDueDate}`
              : 'Checked Out'
          }
        />
      );
    }
    return (
      <StatusTag
        variant="success"
        icon="check_circle"
        label={`Available (${book.availableCopies} ${
          book.availableCopies === 1 ? 'copy' : 'copies'
        })`}
      />
    );
  };

  return (
    <div
      role="tabpanel"
      id="panel-books"
      aria-labelledby="tab-books"
      tabIndex={0}
      className="pt-gutter-lg flex flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-[18px] font-semibold leading-[24px] text-light-primary dark:text-dark-primary">
            Book Catalog
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Manage print, Braille, and multilingual university holdings
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAddBook}
          className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span
            className="material-symbols-outlined text-[20px]"
            aria-hidden="true"
          >
            add
          </span>
          <span>Add Book</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-sm">
        <div
          role="group"
          aria-label="Filter catalog by language"
          className="flex flex-wrap items-center gap-gutter-xs"
        >
          {LANGUAGES.map((lang) => {
            const active = languageFilter === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                aria-pressed={active}
                className={`min-h-[40px] px-gutter-md py-gutter-xs rounded font-label text-[13px] font-semibold whitespace-nowrap transition-colors duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
                  active
                    ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setAssistiveOnly((prev) => !prev)}
          aria-pressed={assistiveOnly}
          className={`inline-flex items-center gap-gutter-xs min-h-[40px] px-gutter-md py-gutter-xs rounded border font-label text-[13px] font-semibold whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${
            assistiveOnly
              ? 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container dark:bg-dark-secondary-container dark:border-dark-secondary dark:text-dark-on-secondary-container'
              : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
          }`}
        >
          <span
            className="material-symbols-outlined text-[18px]"
            aria-hidden="true"
          >
            accessibility_new
          </span>
          <span>Accessible Formats Only</span>
        </button>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <span
            className="material-symbols-outlined text-[36px] text-light-outline dark:text-dark-outline"
            aria-hidden="true"
          >
            menu_book
          </span>
          <div>
            <p className="font-title text-[16px] font-semibold text-light-primary dark:text-dark-primary">
              No matching books in catalog
            </p>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Try clearing your filters or add a new holding to the library.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => {
                setLanguageFilter('All');
                setAssistiveOnly(false);
                onClearSearch();
              }}
              className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary"
            >
              Reset Filters
            </button>
            <button
              type="button"
              onClick={onOpenAddBook}
              className="min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold"
            >
              Add Book
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop & Tablet Table */}
          <div className="hidden md:block bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Library Book Catalog with cover, title, author, ISBN, language,
                category, availability, and actions
              </caption>
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Book
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    ISBN
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Language
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Category &amp; Format
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Availability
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
                {filteredBooks.map((book) => (
                  <tr
                    key={book.id}
                    className="hover:bg-light-surface-container-low/50 dark:hover:bg-dark-surface-container/50"
                  >
                    <td className="px-gutter-md py-gutter-md">
                      <div className="flex items-center gap-gutter-md">
                        <BookCover
                          title={book.title}
                          language={book.language}
                          coverUrl={book.coverUrl}
                        />
                        <div>
                          <p className="font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary">
                            {book.title}
                          </p>
                          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {book.author}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-gutter-md py-gutter-md font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                      {book.isbn}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                      {book.language}
                    </td>
                    <td className="px-gutter-md py-gutter-md">
                      <p className="font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                        {book.category}
                      </p>
                      <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {book.format}
                      </p>
                    </td>
                    <td className="px-gutter-md py-gutter-md">
                      {renderAvailability(book)}
                    </td>
                    <td className="px-gutter-md py-gutter-md text-right">
                      <div className="inline-flex items-center gap-gutter-xs">
                        {book.availableCopies > 0 && (
                          <button
                            type="button"
                            onClick={() => onIssueBook(book)}
                            aria-label={`Issue ${book.title}`}
                            title="Issue book to student"
                            className="inline-flex items-center justify-center min-h-[44px] px-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-secondary dark:text-dark-secondary hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container font-label text-[13px] font-semibold whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                          >
                            Issue
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onEditBook(book)}
                          aria-label={`Edit ${book.title}`}
                          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        >
                          <span
                            className="material-symbols-outlined text-[20px]"
                            aria-hidden="true"
                          >
                            edit
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteBook(book)}
                          aria-label={`Delete ${book.title}`}
                          className="inline-flex items-center justify-center w-[44px] h-[44px] rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-error dark:text-dark-error hover:bg-light-error-container dark:hover:bg-dark-error-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        >
                          <span
                            className="material-symbols-outlined text-[20px]"
                            aria-hidden="true"
                          >
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden flex flex-col gap-gutter-sm">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex gap-gutter-md"
              >
                <BookCover
                  title={book.title}
                  language={book.language}
                  coverUrl={book.coverUrl}
                  size="md"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                  <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
                    {book.title}
                  </h3>
                  <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {book.author} · {book.language}
                  </p>
                  <p className="font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {book.isbn}
                  </p>
                  <div className="pt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-xs">
                    {renderAvailability(book)}
                    <div className="flex items-center gap-gutter-xs">
                      {book.availableCopies > 0 && (
                        <button
                          type="button"
                          onClick={() => onIssueBook(book)}
                          className="min-h-[40px] px-gutter-sm rounded border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-semibold text-light-secondary dark:text-dark-secondary"
                        >
                          Issue
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onEditBook(book)}
                        aria-label={`Edit ${book.title}`}
                        className="inline-flex items-center justify-center w-[40px] h-[40px] rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          edit
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteBook(book)}
                        aria-label={`Delete ${book.title}`}
                        className="inline-flex items-center justify-center w-[40px] h-[40px] rounded border border-light-outline-variant dark:border-dark-outline-variant text-light-error dark:text-dark-error"
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          aria-hidden="true"
                        >
                          delete
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
