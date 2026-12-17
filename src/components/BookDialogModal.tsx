import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AccessibleFormat,
  Book,
  BookCategory,
  BookLanguage,
} from '../types/library';
import { isValidIsbn13 } from '../utils/formatters';

interface BookDialogModalProps {
  isOpen: boolean;
  editingBook: Book | null;
  onClose: () => void;
  onSave: (bookData: Omit<Book, 'id'>, existingId?: string) => void;
}

export function BookDialogModal({
  isOpen,
  editingBook,
  onClose,
  onSave,
}: BookDialogModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [language, setLanguage] = useState<BookLanguage>('English');
  const [category, setCategory] = useState<BookCategory>('Computer Science');
  const [format, setFormat] = useState<AccessibleFormat>(
    'Print & Screen-Reader PDF'
  );
  const [copies, setCopies] = useState('2');

  const [titleError, setTitleError] = useState(false);
  const [authorError, setAuthorError] = useState(false);
  const [isbnError, setIsbnError] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (editingBook) {
        setTitle(editingBook.title);
        setAuthor(editingBook.author);
        setIsbn(editingBook.isbn);
        setLanguage(editingBook.language);
        setCategory(editingBook.category);
        setFormat(editingBook.format);
        setCopies(String(editingBook.totalCopies));
      } else {
        setTitle('');
        setAuthor('');
        setIsbn('');
        setLanguage('English');
        setCategory('Computer Science');
        setFormat('Print & Screen-Reader PDF');
        setCopies('2');
      }
      setTitleError(false);
      setAuthorError(false);
      setIsbnError(false);

      if (!dialog.open) {
        dialog.showModal();
      }
      setTimeout(() => titleInputRef.current?.focus(), 0);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, editingBook]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validTitle = title.trim().length > 0;
    const validAuthor = author.trim().length > 0;
    const validIsbn = isValidIsbn13(isbn);

    setTitleError(!validTitle);
    setAuthorError(!validAuthor);
    setIsbnError(!validIsbn);

    if (!validTitle || !validAuthor || !validIsbn) {
      return;
    }

    const totalCopies = Math.max(1, parseInt(copies, 10) || 1);
    const issuedCount = editingBook
      ? Math.max(0, editingBook.totalCopies - editingBook.availableCopies)
      : 0;
    const availableCopies = Math.max(0, totalCopies - issuedCount);

    onSave(
      {
        title: title.trim(),
        author: author.trim(),
        isbn: isbn.trim(),
        language,
        category,
        format,
        totalCopies,
        availableCopies,
        coverUrl: editingBook?.coverUrl,
        overdueReturn: editingBook?.overdueReturn,
        borrowedDueDate: editingBook?.borrowedDueDate,
      },
      editingBook?.id
    );
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="book-dialog-title"
      aria-describedby="book-dialog-desc"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-0 max-w-lg w-[calc(100%-2rem)] text-light-on-surface dark:text-dark-on-surface"
    >
      <form onSubmit={handleSubmit} noValidate>
        <header className="flex items-start justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="book-dialog-title"
              className="font-title text-[18px] font-semibold text-light-primary dark:text-dark-primary"
            >
              {editingBook ? `Edit Book: ${editingBook.title}` : 'Add New Book'}
            </h2>
            <p
              id="book-dialog-desc"
              className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              All fields marked with * are required.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Add Book dialog"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="book-title-input"
              className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Book title{' '}
              <span
                className="text-light-error dark:text-dark-error"
                aria-hidden="true"
              >
                *
              </span>
            </label>
            <input
              ref={titleInputRef}
              id="book-title-input"
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (titleError) setTitleError(false);
              }}
              aria-invalid={titleError}
              aria-describedby="book-title-error"
              placeholder="e.g., Operating System Concepts"
              className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
            />
            {titleError && (
              <span
                id="book-title-error"
                role="alert"
                className="inline-flex items-center gap-gutter-xs font-label text-[12px] font-medium text-light-error dark:text-dark-error"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  error
                </span>
                Please enter the book title as printed on the cover.
              </span>
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="book-author-input"
              className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Author{' '}
              <span
                className="text-light-error dark:text-dark-error"
                aria-hidden="true"
              >
                *
              </span>
            </label>
            <input
              id="book-author-input"
              type="text"
              required
              value={author}
              onChange={(e) => {
                setAuthor(e.target.value);
                if (authorError) setAuthorError(false);
              }}
              aria-invalid={authorError}
              aria-describedby="book-author-error"
              placeholder="e.g., Abraham Silberschatz"
              className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
            />
            {authorError && (
              <span
                id="book-author-error"
                role="alert"
                className="inline-flex items-center gap-gutter-xs font-label text-[12px] font-medium text-light-error dark:text-dark-error"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  error
                </span>
                Please enter the author or editor name.
              </span>
            )}
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="book-isbn-input"
              className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              ISBN-13{' '}
              <span
                className="text-light-error dark:text-dark-error"
                aria-hidden="true"
              >
                *
              </span>
            </label>
            <input
              id="book-isbn-input"
              type="text"
              required
              value={isbn}
              onChange={(e) => {
                setIsbn(e.target.value);
                if (isbnError) setIsbnError(false);
              }}
              aria-invalid={isbnError}
              aria-describedby="book-isbn-hint book-isbn-error"
              placeholder="e.g., 978-0262046305"
              className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-mono text-[13px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
            />
            <span
              id="book-isbn-hint"
              className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Include 13 digits (hyphens optional).
            </span>
            {isbnError && (
              <span
                id="book-isbn-error"
                role="alert"
                className="inline-flex items-center gap-gutter-xs font-label text-[12px] font-medium text-light-error dark:text-dark-error"
              >
                <span
                  className="material-symbols-outlined text-[16px]"
                  aria-hidden="true"
                >
                  error
                </span>
                Enter a valid 13-digit ISBN (e.g., 978-0262046305).
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="book-lang-select"
                className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Language
              </label>
              <select
                id="book-lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as BookLanguage)}
                className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Tamil">Tamil</option>
                <option value="Marathi">Marathi</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="book-cat-select"
                className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Category
              </label>
              <select
                id="book-cat-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as BookCategory)}
                className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Biography">Biography</option>
                <option value="Classic Literature">Classic Literature</option>
                <option value="Classical Literature">
                  Classical Literature
                </option>
                <option value="Engineering">Engineering</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="book-format-select"
                className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Accessible Format
              </label>
              <select
                id="book-format-select"
                value={format}
                onChange={(e) =>
                  setFormat(e.target.value as AccessibleFormat)
                }
                className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              >
                <option value="Print & Screen-Reader PDF">
                  Print &amp; Screen-Reader PDF
                </option>
                <option value="Print & Braille">Print &amp; Braille</option>
                <option value="Print & DAISY Audio">
                  Print &amp; DAISY Audio
                </option>
                <option value="Bilingual Print & Large Print">
                  Bilingual Print &amp; Large Print
                </option>
                <option value="Screen-Reader EPUB">Screen-Reader EPUB</option>
                <option value="Print">Print</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="book-copies-input"
                className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Total Copies
              </label>
              <input
                id="book-copies-input"
                type="number"
                min={1}
                max={99}
                value={copies}
                onChange={(e) => setCopies(e.target.value)}
                className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-mono text-[14px] tabular-nums focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              />
            </div>
          </div>
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            {editingBook ? 'Save Changes' : 'Save Book'}
          </button>
        </footer>
      </form>
    </dialog>
  );
}
