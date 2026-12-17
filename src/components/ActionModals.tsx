import { FormEvent, useEffect, useRef, useState } from 'react';
import { Book, Student } from '../types/library';

interface DeleteBookDialogProps {
  book: Book | null;
  onCancel: () => void;
  onConfirm: (bookId: string) => void;
}

export function DeleteBookDialog({
  book,
  onCancel,
  onConfirm,
}: DeleteBookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (book && !dialog.open) dialog.showModal();
    else if (!book && dialog.open) dialog.close();
  }, [book]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-book-title"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onCancel();
      }}
      className="m-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-0 max-w-md w-[calc(100%-2rem)] text-light-on-surface dark:text-dark-on-surface"
    >
      <div className="p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-start gap-gutter-md">
          <span
            className="material-symbols-outlined text-[24px] text-light-error dark:text-dark-error shrink-0"
            aria-hidden="true"
          >
            warning
          </span>
          <div>
            <h2
              id="delete-book-title"
              className="font-title text-[18px] font-semibold text-light-primary dark:text-dark-primary"
            >
              Remove Book from Catalog
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Are you sure you want to remove{' '}
              <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                {book?.title}
              </span>
              ? This action updates the institutional catalog immediately.
            </p>
          </div>
        </div>
      </div>
      <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
        <button
          type="button"
          onClick={onCancel}
          className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            if (book) onConfirm(book.id);
          }}
          className="min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-error text-light-on-error font-label text-[14px] font-semibold"
        >
          Delete Book
        </button>
      </footer>
    </dialog>
  );
}

interface StudentDialogModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (student: Omit<Student, 'id'>) => void;
}

export function StudentDialogModal({
  isOpen,
  onClose,
  onSave,
}: StudentDialogModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [department, setDepartment] = useState('Computer Science & Engg.');
  const [year, setYear] = useState<Student['year']>('3rd Year');
  const [phone, setPhone] = useState('');
  const [assistiveMember, setAssistiveMember] = useState(false);
  const [preferredFormat, setPreferredFormat] = useState('DAISY Audio');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      setName('');
      setRollNumber('');
      setDepartment('Computer Science & Engg.');
      setYear('3rd Year');
      setPhone('');
      setAssistiveMember(false);
      setPreferredFormat('DAISY Audio');
      setFormError('');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rollNumber.trim() || !phone.trim()) {
      setFormError('Please fill in student name, roll number, and phone.');
      return;
    }
    onSave({
      name: name.trim(),
      rollNumber: rollNumber.trim().toUpperCase(),
      department,
      year,
      phone: phone.trim(),
      assistiveMember,
      preferredFormat: assistiveMember ? preferredFormat : undefined,
    });
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="student-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-0 max-w-lg w-[calc(100%-2rem)] text-light-on-surface dark:text-dark-on-surface"
    >
      <form onSubmit={handleSubmit} noValidate>
        <header className="flex items-start justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="student-dialog-title"
              className="font-title text-[18px] font-semibold text-light-primary dark:text-dark-primary"
            >
              Register Library Student
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Enroll an undergraduate or postgraduate member
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close student registration dialog"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {formError && (
            <div
              role="alert"
              className="p-gutter-sm rounded bg-light-error-container text-light-on-error-container font-label text-[13px] flex items-center gap-gutter-xs"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                error
              </span>
              <span>{formError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="stu-name" className="font-label text-[13px] font-semibold">
                Student Name *
              </label>
              <input
                id="stu-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Meera Krishnan"
                className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="stu-roll" className="font-label text-[13px] font-semibold">
                Roll Number *
              </label>
              <input
                id="stu-roll"
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g., 2025CSE104"
                className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container font-mono text-[13px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="stu-dept" className="font-label text-[13px] font-semibold">
                Department
              </label>
              <select
                id="stu-dept"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
              >
                <option>Computer Science &amp; Engg.</option>
                <option>Electronics &amp; Comm.</option>
                <option>Mechanical Engg.</option>
                <option>Biotechnology</option>
                <option>Civil Engineering</option>
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="stu-year" className="font-label text-[13px] font-semibold">
                Academic Year
              </label>
              <select
                id="stu-year"
                value={year}
                onChange={(e) => setYear(e.target.value as Student['year'])}
                className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="stu-phone" className="font-label text-[13px] font-semibold">
              Phone Number *
            </label>
            <input
              id="stu-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98400 11223"
              className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px] tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs pt-1">
            <label className="inline-flex items-center gap-gutter-sm min-h-[44px] cursor-pointer">
              <input
                type="checkbox"
                checked={assistiveMember}
                onChange={(e) => setAssistiveMember(e.target.checked)}
                className="w-5 h-5 rounded border-light-outline text-light-secondary focus:ring-focus-ring"
              />
              <span className="font-label text-[14px] font-medium">
                Enroll in Assistive-Tech Access Program (Braille / DAISY / Large Print)
              </span>
            </label>

            {assistiveMember && (
              <select
                aria-label="Preferred accessible format"
                value={preferredFormat}
                onChange={(e) => setPreferredFormat(e.target.value)}
                className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
              >
                <option value="DAISY Audio">DAISY Audio</option>
                <option value="Braille">Braille</option>
                <option value="Large Print">Large Print</option>
                <option value="Screen-Reader EPUB">Screen-Reader EPUB</option>
              </select>
            )}
          </div>
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold"
          >
            Register Student
          </button>
        </footer>
      </form>
    </dialog>
  );
}

interface IssueBookDialogProps {
  isOpen: boolean;
  preselectedBookId: string | null;
  books: Book[];
  students: Student[];
  loanPeriodDays: number;
  onClose: () => void;
  onIssue: (bookId: string, studentId: string) => void;
}

export function IssueBookDialog({
  isOpen,
  preselectedBookId,
  books,
  students,
  loanPeriodDays,
  onClose,
  onIssue,
}: IssueBookDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const availableBooks = books.filter((b) => b.availableCopies > 0);
  const [selectedBookId, setSelectedBookId] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      const initialBook =
        preselectedBookId &&
        availableBooks.some((b) => b.id === preselectedBookId)
          ? preselectedBookId
          : availableBooks[0]?.id ?? '';
      setSelectedBookId(initialBook);
      setSelectedStudentId(students[0]?.id ?? '');
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, preselectedBookId, books, students]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedBookId || !selectedStudentId) return;
    onIssue(selectedBookId, selectedStudentId);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="issue-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-0 max-w-md w-[calc(100%-2rem)] text-light-on-surface dark:text-dark-on-surface"
    >
      <form onSubmit={handleSubmit}>
        <header className="flex items-start justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="issue-dialog-title"
              className="font-title text-[18px] font-semibold text-light-primary dark:text-dark-primary"
            >
              Issue Book to Student
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Standard {loanPeriodDays}-day circulation loan
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Issue Book dialog"
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {availableBooks.length === 0 ? (
            <p className="font-body text-[14px] text-light-error dark:text-dark-error">
              All catalog copies are currently checked out. Mark a book as
              returned first.
            </p>
          ) : (
            <>
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="issue-book-select"
                  className="font-label text-[13px] font-semibold"
                >
                  Select Available Book
                </label>
                <select
                  id="issue-book-select"
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
                >
                  {availableBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.availableCopies} available)
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="issue-student-select"
                  className="font-label text-[13px] font-semibold"
                >
                  Select Registered Student
                </label>
                <select
                  id="issue-student-select"
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-[14px]"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.rollNumber})
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
        </div>

        <footer className="flex items-center justify-end gap-gutter-sm px-gutter-lg py-gutter-md border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary font-label text-[14px] font-semibold"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={availableBooks.length === 0}
            className="min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold disabled:opacity-50"
          >
            Confirm Issue
          </button>
        </footer>
      </form>
    </dialog>
  );
}
