export type BookLanguage = 'English' | 'Hindi' | 'Tamil' | 'Marathi';

export type BookCategory =
  | 'Computer Science'
  | 'Biography'
  | 'Classic Literature'
  | 'Classical Literature'
  | 'Engineering';

export type AccessibleFormat =
  | 'Print'
  | 'Print & Braille'
  | 'Print & DAISY Audio'
  | 'Bilingual Print & Large Print'
  | 'Screen-Reader EPUB'
  | 'Print & Screen-Reader PDF';

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  language: BookLanguage;
  category: BookCategory;
  format: AccessibleFormat;
  totalCopies: number;
  availableCopies: number;
  overdueReturn?: boolean;
  borrowedDueDate?: string;
  coverUrl?: string;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
  year: '1st Year' | '2nd Year' | '3rd Year' | '4th Year' | 'Postgraduate';
  phone: string;
  assistiveMember: boolean;
  preferredFormat?: string;
}

export type BorrowingStatus = 'Returned' | 'Borrowed' | 'Overdue';

export interface BorrowingRecord {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  bookId: string;
  bookTitle: string;
  issueDate: string;
  dueDate: string;
  returnDate: string | null;
  fineAmount: number;
  finePaid: boolean;
  status: BorrowingStatus;
}

export interface MonthlyVolume {
  month: string;
  fullMonth: string;
  count: number;
  printCount: number;
  accessibleCount: number;
}

export type NavSection =
  | 'overview'
  | 'books'
  | 'students'
  | 'borrowing'
  | 'returns'
  | 'reports'
  | 'settings';

export type WorkspaceTab = 'overview' | 'books' | 'students' | 'borrowing';

export interface AccessibilitySettings {
  darkMode: boolean;
  largePrint: boolean;
  reduceMotion: boolean;
  dailyFineRate: number;
  loanPeriodDays: number;
}
