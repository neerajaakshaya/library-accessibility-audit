import {
  AccessibilitySettings,
  Book,
  BorrowingRecord,
  MonthlyVolume,
  Student,
} from '../types/library';

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'book-1',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262046305',
    language: 'English',
    category: 'Computer Science',
    format: 'Print & Screen-Reader PDF',
    totalCopies: 4,
    availableCopies: 4,
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBakICZcqYbs18hFFi5vRYIJublT1e8oAKY8t-twUkFQNWraMN3GCjW1I69S7pKAY2tmQdMgelvAuZhMHjVJngcKma6ostQ0SakOeV2b36oC0yqqikovogGvmXCSw6HxyWs56GDSDJ42YQN0hycInZYLrILNvhS_8h1pdcOfeJmtxpYmTJvaeL4Mj_GuxZ3eWTzd2fjzM1889um1RTHCUXlf1TTG1qv_DwA9uGFVCVEzAMwZaJDIInnvQ',
  },
  {
    id: 'book-2',
    title: 'Wings of Fire',
    author: 'A.P.J. Abdul Kalam',
    isbn: '978-8173711466',
    language: 'English',
    category: 'Biography',
    format: 'Print & DAISY Audio',
    totalCopies: 1,
    availableCopies: 0,
    borrowedDueDate: '24-12-2026',
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDK7BzBNnw5u2dh5rnPAnP421C9iL7OVvexviEnZ_AP7iVrpOnMd3nTnglyaEeu98tIsWbEg3BmQRRfrga6XPAmfK5Cy8oMxITzZYc4_JOrl7GqM09TbzflydxJo-PL7rD7apKaNTR3GdqIbqkMN4JyEHPZ4DTZTD5Lj7Sj6XOSyTsY2eyS9LtxkOsZq2Lphz7Plo91CbciqSBs8M3mH2G5W3pmnULa6ASTkks5nc3JLuJSgBQKaAbD8vPL0A',
  },
  {
    id: 'book-3',
    title: 'Godan',
    author: 'Munshi Premchand',
    isbn: '978-8126700226',
    language: 'Hindi',
    category: 'Classic Literature',
    format: 'Print & Braille',
    totalCopies: 2,
    availableCopies: 2,
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBGYRjFPmm8v3rWEWyBoiAr-k17Uv03XKld4T3Y7Xi8qAAHiU7slv6-l2kKXxqNPQRZKAj6bhvMicbtJbLW8515sK1JzUcYvCSIYhNatHZGsv7XBhlWXkeN-QQ3w4HC4B0E4ew9sb_A9ElrGv0oRG_3Pgn2bH4ieR2DKvUskTvhpw7B-GxtpXtn9WcCgkDDD8rgu3xr8zC4O71u0XbqgKk8P8cJXc1w42eoxC04joTUWnGIdg',
  },
  {
    id: 'book-4',
    title: 'Tirukkural (Bilingual Edition)',
    author: 'Thiruvalluvar',
    isbn: '978-8172540890',
    language: 'Tamil',
    category: 'Classical Literature',
    format: 'Bilingual Print & Large Print',
    totalCopies: 1,
    availableCopies: 0,
    overdueReturn: true,
    coverUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAiu7haIpR4gug1L4rkvBdGM3X-Q9-ojIu82JYzMyBrjKnGjwLVWVunYBYWDR-2inkYOoorDpafDSiNGPUyRAo_2hxJTSl6OfRkrqM8nW-FkDeZucyiwnSO_Ewd3e1-YZr0z2PwOs64W9-c-m6iOYzZzlPt_2VP8c1j4A5TueKRLYuaAAp4mbcK7ZdqkvHSuMnmXIbS0ciaq05xuyuVNDT9eajFkYF_TgOIzxv-CvgnYw9Ot5gFN58',
  },
  {
    id: 'book-5',
    title: 'Shyamchi Aai',
    author: 'Sane Guruji',
    isbn: '978-8171852345',
    language: 'Marathi',
    category: 'Classic Literature',
    format: 'Print & Braille',
    totalCopies: 3,
    availableCopies: 3,
  },
  {
    id: 'book-6',
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz',
    isbn: '978-1119800361',
    language: 'English',
    category: 'Engineering',
    format: 'Screen-Reader EPUB',
    totalCopies: 5,
    availableCopies: 5,
  },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'stu-1',
    name: 'Ananya Deshmukh',
    rollNumber: '2024CSE042',
    department: 'Computer Science & Engg.',
    year: '3rd Year',
    phone: '+91 98401 23456',
    assistiveMember: false,
  },
  {
    id: 'stu-2',
    name: 'Rohan Kulkarni',
    rollNumber: '2023ECE118',
    department: 'Electronics & Comm.',
    year: '4th Year',
    phone: '+91 98204 51120',
    assistiveMember: true,
    preferredFormat: 'DAISY Audio',
  },
  {
    id: 'stu-3',
    name: 'Karthik Balasubramanian',
    rollNumber: '2024MEC019',
    department: 'Mechanical Engg.',
    year: '3rd Year',
    phone: '+91 94440 87612',
    assistiveMember: true,
    preferredFormat: 'Large Print',
  },
  {
    id: 'stu-4',
    name: 'Priya Nair',
    rollNumber: '2025BIO087',
    department: 'Biotechnology',
    year: '2nd Year',
    phone: '+91 99402 65431',
    assistiveMember: false,
  },
];

export const INITIAL_BORROWINGS: BorrowingRecord[] = [
  {
    id: 'bor-1',
    studentId: 'stu-1',
    studentName: 'Ananya Deshmukh',
    rollNumber: '2024CSE042',
    bookId: 'book-1',
    bookTitle: 'Introduction to Algorithms',
    issueDate: '03-12-2026',
    dueDate: '17-12-2026',
    returnDate: '17-12-2026',
    fineAmount: 0,
    finePaid: true,
    status: 'Returned',
  },
  {
    id: 'bor-2',
    studentId: 'stu-2',
    studentName: 'Rohan Kulkarni',
    rollNumber: '2023ECE118',
    bookId: 'book-2',
    bookTitle: 'Wings of Fire',
    issueDate: '10-12-2026',
    dueDate: '24-12-2026',
    returnDate: null,
    fineAmount: 0,
    finePaid: false,
    status: 'Borrowed',
  },
  {
    id: 'bor-3',
    studentId: 'stu-3',
    studentName: 'Karthik Balasubramanian',
    rollNumber: '2024MEC019',
    bookId: 'book-4',
    bookTitle: 'Tirukkural (Bilingual Edition)',
    issueDate: '17-11-2026',
    dueDate: '01-12-2026',
    returnDate: null,
    fineAmount: 120,
    finePaid: false,
    status: 'Overdue',
  },
];

export const MONTHLY_BORROWING_DATA: MonthlyVolume[] = [
  { month: 'Jul', fullMonth: 'July 2026', count: 840, printCount: 742, accessibleCount: 98 },
  { month: 'Aug', fullMonth: 'August 2026', count: 1120, printCount: 985, accessibleCount: 135 },
  { month: 'Sep', fullMonth: 'September 2026', count: 1380, printCount: 1204, accessibleCount: 176 },
  { month: 'Oct', fullMonth: 'October 2026', count: 1210, printCount: 1052, accessibleCount: 158 },
  { month: 'Nov', fullMonth: 'November 2026', count: 1490, printCount: 1296, accessibleCount: 194 },
  { month: 'Dec', fullMonth: 'December 2026', count: 1284, printCount: 1112, accessibleCount: 172 },
];

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  darkMode: false,
  largePrint: false,
  reduceMotion: false,
  dailyFineRate: 10,
  loanPeriodDays: 14,
};

// Institutional archive baselines so KPI cards start exactly at the Stitch figures
// while dynamically reflecting additions, deletions, checkouts, and returns.
export const BASELINE_ARCHIVE = {
  baseTotalBooks: 24860 - INITIAL_BOOKS.reduce((sum, b) => sum + b.totalCopies, 0),
  baseRegisteredStudents: 4312 - INITIAL_STUDENTS.length,
  baseAssistiveMembers:
    148 - INITIAL_STUDENTS.filter((s) => s.assistiveMember).length,
  baseActiveBorrowed:
    1284 - INITIAL_BORROWINGS.filter((r) => r.status !== 'Returned').length,
  baseOverdueReturns:
    18 - INITIAL_BORROWINGS.filter((r) => r.status === 'Overdue').length,
  basePendingFines:
    1420 -
    INITIAL_BORROWINGS.filter((r) => !r.finePaid).reduce(
      (sum, r) => sum + r.fineAmount,
      0
    ),
};
