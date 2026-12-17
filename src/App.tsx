import { useEffect, useMemo, useState } from 'react';
import {
  DeleteBookDialog,
  IssueBookDialog,
  StudentDialogModal,
} from './components/ActionModals';
import { BookDialogModal } from './components/BookDialogModal';
import { BooksPanel } from './components/BooksPanel';
import { BorrowingPanel } from './components/BorrowingPanel';
import { NavigationDrawer } from './components/NavigationDrawer';
import { OverviewPanel } from './components/OverviewPanel';
import { ReportsView } from './components/ReportsView';
import { SettingsView } from './components/SettingsView';
import { SidebarNav } from './components/SidebarNav';
import { StudentsPanel } from './components/StudentsPanel';
import { TopHeader } from './components/TopHeader';
import { WorkspaceTabs } from './components/WorkspaceTabs';
import {
  BASELINE_ARCHIVE,
  DEFAULT_SETTINGS,
  INITIAL_BOOKS,
  INITIAL_BORROWINGS,
  INITIAL_STUDENTS,
  MONTHLY_BORROWING_DATA,
} from './data/initialData';
import {
  AccessibilitySettings,
  Book,
  BorrowingRecord,
  BorrowingStatus,
  NavSection,
  Student,
  WorkspaceTab,
} from './types/library';
import { addDaysToIndianDate, formatIndianDate } from './utils/formatters';

const STORAGE_KEYS = {
  books: 'accesslib_books_v1',
  students: 'accesslib_students_v1',
  borrowings: 'accesslib_borrowings_v1',
  settings: 'accesslib_settings_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [books, setBooks] = useState<Book[]>(() =>
    loadFromStorage(STORAGE_KEYS.books, INITIAL_BOOKS)
  );
  const [students, setStudents] = useState<Student[]>(() =>
    loadFromStorage(STORAGE_KEYS.students, INITIAL_STUDENTS)
  );
  const [borrowings, setBorrowings] = useState<BorrowingRecord[]>(() =>
    loadFromStorage(STORAGE_KEYS.borrowings, INITIAL_BORROWINGS)
  );
  const [settings, setSettings] = useState<AccessibilitySettings>(() =>
    loadFromStorage(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [borrowingFilter, setBorrowingFilter] = useState<
    'All' | BorrowingStatus | 'Active'
  >('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [deletingBook, setDeletingBook] = useState<Book | null>(null);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [issueBookPreselect, setIssueBookPreselect] = useState<string | null>(
    null
  );
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.books, JSON.stringify(books));
    } catch {
      // Ignore storage quota errors
    }
  }, [books]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
    } catch {
      // Ignore storage quota errors
    }
  }, [students]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.borrowings, JSON.stringify(borrowings));
    } catch {
      // Ignore storage quota errors
    }
  }, [borrowings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }

    const root = document.documentElement;
    root.classList.toggle('dark', settings.darkMode);
    root.classList.toggle('large-print-mode', settings.largePrint);
    root.classList.toggle('reduce-motion', settings.reduceMotion);
  }, [settings]);

  const metrics = useMemo(() => {
    const catalogCopies = books.reduce((sum, b) => sum + b.totalCopies, 0);
    const activeLoans = borrowings.filter(
      (b) => b.status !== 'Returned'
    ).length;
    const overdueRecords = borrowings.filter((b) => b.status === 'Overdue');
    const activeFines = borrowings
      .filter((b) => !b.finePaid)
      .reduce((sum, b) => sum + b.fineAmount, 0);

    return {
      totalBooks: BASELINE_ARCHIVE.baseTotalBooks + catalogCopies,
      registeredStudents:
        BASELINE_ARCHIVE.baseRegisteredStudents + students.length,
      assistiveMembers:
        BASELINE_ARCHIVE.baseAssistiveMembers +
        students.filter((s) => s.assistiveMember).length,
      booksBorrowed: BASELINE_ARCHIVE.baseActiveBorrowed + activeLoans,
      overdueReturns:
        BASELINE_ARCHIVE.baseOverdueReturns + overdueRecords.length,
      pendingFinesTotal: BASELINE_ARCHIVE.basePendingFines + activeFines,
    };
  }, [books, students, borrowings]);

  const handleSelectNavSection = (section: NavSection) => {
    setActiveSection(section);
    if (section === 'returns') {
      setBorrowingFilter('Active');
    } else if (section === 'borrowing') {
      setBorrowingFilter('All');
    }
  };

  const handleSelectWorkspaceTab = (tab: WorkspaceTab) => {
    setActiveSection(tab);
    if (tab === 'borrowing') {
      setBorrowingFilter('All');
    }
  };

  const handleSaveBook = (
    bookData: Omit<Book, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      setBooks((prev) =>
        prev.map((b) => (b.id === existingId ? { ...bookData, id: existingId } : b))
      );
      setAnnouncement(`Updated book ${bookData.title}`);
    } else {
      const newBook: Book = {
        ...bookData,
        id: `book-${Date.now()}`,
      };
      setBooks((prev) => [newBook, ...prev]);
      setAnnouncement(`Added ${bookData.title} to the library catalog`);
    }
    setEditingBook(null);
  };

  const handleConfirmDeleteBook = (bookId: string) => {
    const target = books.find((b) => b.id === bookId);
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    setDeletingBook(null);
    if (target) {
      setAnnouncement(`Removed ${target.title} from catalog`);
    }
  };

  const handleSaveStudent = (studentData: Omit<Student, 'id'>) => {
    const newStudent: Student = {
      ...studentData,
      id: `stu-${Date.now()}`,
    };
    setStudents((prev) => [newStudent, ...prev]);
    setAnnouncement(`Registered student ${studentData.name}`);
  };

  const handleIssueBook = (bookId: string, studentId: string) => {
    const book = books.find((b) => b.id === bookId);
    const student = students.find((s) => s.id === studentId);
    if (!book || !student || book.availableCopies <= 0) return;

    const todayStr = formatIndianDate(new Date());
    const dueStr = addDaysToIndianDate(settings.loanPeriodDays);

    const newRecord: BorrowingRecord = {
      id: `bor-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      rollNumber: student.rollNumber,
      bookId: book.id,
      bookTitle: book.title,
      issueDate: todayStr,
      dueDate: dueStr,
      returnDate: null,
      fineAmount: 0,
      finePaid: false,
      status: 'Borrowed',
    };

    setBorrowings((prev) => [newRecord, ...prev]);
    setBooks((prev) =>
      prev.map((b) =>
        b.id === book.id
          ? {
              ...b,
              availableCopies: Math.max(0, b.availableCopies - 1),
              borrowedDueDate: dueStr,
            }
          : b
      )
    );
    setAnnouncement(`Issued ${book.title} to ${student.name}`);
  };

  const handleMarkReturned = (recordId: string) => {
    const target = borrowings.find((r) => r.id === recordId);
    if (!target || target.status === 'Returned') return;

    const todayStr = formatIndianDate(new Date());

    setBorrowings((prev) =>
      prev.map((r) =>
        r.id === recordId
          ? {
              ...r,
              returnDate: todayStr,
              finePaid: true,
              status: 'Returned',
            }
          : r
      )
    );

    setBooks((prev) =>
      prev.map((b) =>
        b.id === target.bookId
          ? {
              ...b,
              availableCopies: Math.min(b.totalCopies, b.availableCopies + 1),
              overdueReturn: false,
              borrowedDueDate: undefined,
            }
          : b
      )
    );

    setAnnouncement(
      `Marked ${target.bookTitle} as returned for ${target.studentName}`
    );
  };

  const handleResetDemoData = () => {
    setBooks(INITIAL_BOOKS);
    setStudents(INITIAL_STUDENTS);
    setBorrowings(INITIAL_BORROWINGS);
    setSettings(DEFAULT_SETTINGS);
    setSearchQuery('');
    setAnnouncement('Restored initial Anna University library dataset');
  };

  const activeWorkspaceTab: WorkspaceTab =
    activeSection === 'returns'
      ? 'borrowing'
      : activeSection === 'reports' || activeSection === 'settings'
      ? 'overview'
      : activeSection;

  const pageTitle =
    activeSection === 'reports'
      ? 'Circulation & Accessibility Reports'
      : activeSection === 'settings'
      ? 'Accessibility & Portal Settings'
      : 'Library Management Dashboard';

  const showWorkspaceTabs =
    activeSection !== 'reports' && activeSection !== 'settings';

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-gutter-md focus:left-gutter-md focus:z-50 focus:px-gutter-md focus:py-gutter-sm focus:rounded focus:bg-light-primary focus:text-light-on-primary focus:font-label focus:text-[14px] focus:font-semibold focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-focus-ring"
      >
        Skip to main content
      </a>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Persistent Desktop Sidebar */}
      <SidebarNav
        activeSection={activeSection}
        onSelectSection={handleSelectNavSection}
        overdueCount={metrics.overdueReturns}
      />

      {/* Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenAddBook={() => {
            setEditingBook(null);
            setIsBookModalOpen(true);
          }}
          onOpenDrawer={() => setIsDrawerOpen(true)}
          isDrawerOpen={isDrawerOpen}
          pageTitle={pageTitle}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 p-gutter-md sm:p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg focus:outline-none"
        >
          {/* Tablet & Mobile Search Card */}
          <div className="lg:hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md">
            <label
              htmlFor="responsive-search"
              className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface block mb-gutter-xs"
            >
              Search catalog or student records
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined text-[20px] text-light-outline dark:text-dark-outline absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="responsive-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Title, ISBN, or 2024CSE042"
                className="w-full min-h-[44px] pl-[44px] pr-gutter-md py-gutter-sm rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-body text-[14px] focus:border-light-secondary focus:ring-2 focus:ring-focus-ring focus:outline-none"
              />
            </div>
          </div>

          {showWorkspaceTabs ? (
            <div className="w-full">
              <WorkspaceTabs
                activeTab={activeWorkspaceTab}
                onSelectTab={handleSelectWorkspaceTab}
              />

              {activeWorkspaceTab === 'overview' && (
                <OverviewPanel
                  totalBooksCount={metrics.totalBooks}
                  registeredStudentsCount={metrics.registeredStudents}
                  assistiveMembersCount={metrics.assistiveMembers}
                  booksBorrowedCount={metrics.booksBorrowed}
                  overdueReturnsCount={metrics.overdueReturns}
                  pendingFinesTotal={metrics.pendingFinesTotal}
                  monthlyData={MONTHLY_BORROWING_DATA}
                  recentActivities={borrowings}
                  searchQuery={searchQuery}
                  onNavigateTab={handleSelectWorkspaceTab}
                />
              )}

              {activeWorkspaceTab === 'books' && (
                <BooksPanel
                  books={books}
                  searchQuery={searchQuery}
                  onClearSearch={() => setSearchQuery('')}
                  onOpenAddBook={() => {
                    setEditingBook(null);
                    setIsBookModalOpen(true);
                  }}
                  onEditBook={(book) => {
                    setEditingBook(book);
                    setIsBookModalOpen(true);
                  }}
                  onDeleteBook={(book) => setDeletingBook(book)}
                  onIssueBook={(book) => {
                    setIssueBookPreselect(book.id);
                    setIsIssueModalOpen(true);
                  }}
                />
              )}

              {activeWorkspaceTab === 'students' && (
                <StudentsPanel
                  students={students}
                  borrowings={borrowings}
                  searchQuery={searchQuery}
                  onOpenAddStudent={() => setIsStudentModalOpen(true)}
                />
              )}

              {activeWorkspaceTab === 'borrowing' && (
                <BorrowingPanel
                  borrowings={borrowings}
                  searchQuery={searchQuery}
                  statusFilter={borrowingFilter}
                  onStatusFilterChange={setBorrowingFilter}
                  onOpenIssueBook={() => {
                    setIssueBookPreselect(null);
                    setIsIssueModalOpen(true);
                  }}
                  onMarkReturned={handleMarkReturned}
                />
              )}
            </div>
          ) : activeSection === 'reports' ? (
            <ReportsView
              books={books}
              students={students}
              borrowings={borrowings}
              pendingFinesTotal={metrics.pendingFinesTotal}
            />
          ) : (
            <SettingsView
              settings={settings}
              onUpdateSettings={setSettings}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>
      </div>

      {/* Navigation Drawer (Tablet & Mobile) */}
      <NavigationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        activeSection={activeSection}
        onSelectSection={handleSelectNavSection}
        overdueCount={metrics.overdueReturns}
      />

      {/* Modals */}
      <BookDialogModal
        isOpen={isBookModalOpen}
        editingBook={editingBook}
        onClose={() => {
          setIsBookModalOpen(false);
          setEditingBook(null);
        }}
        onSave={handleSaveBook}
      />

      <DeleteBookDialog
        book={deletingBook}
        onCancel={() => setDeletingBook(null)}
        onConfirm={handleConfirmDeleteBook}
      />

      <StudentDialogModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        onSave={handleSaveStudent}
      />

      <IssueBookDialog
        isOpen={isIssueModalOpen}
        preselectedBookId={issueBookPreselect}
        books={books}
        students={students}
        loanPeriodDays={settings.loanPeriodDays}
        onClose={() => {
          setIsIssueModalOpen(false);
          setIssueBookPreselect(null);
        }}
        onIssue={handleIssueBook}
      />
    </div>
  );
}
