import { useState } from 'react';
import { BorrowingRecord, Student } from '../types/library';
import { StatusTag } from './StatusTag';

interface StudentsPanelProps {
  students: Student[];
  borrowings: BorrowingRecord[];
  searchQuery: string;
  onOpenAddStudent: () => void;
}

export function StudentsPanel({
  students,
  borrowings,
  searchQuery,
  onOpenAddStudent,
}: StudentsPanelProps) {
  const [assistiveFilter, setAssistiveFilter] = useState<'all' | 'assistive'>(
    'all'
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStudents = students.filter((student) => {
    const matchesAssistive =
      assistiveFilter === 'all' || student.assistiveMember;
    const matchesQuery =
      !normalizedQuery ||
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.rollNumber.toLowerCase().includes(normalizedQuery) ||
      student.department.toLowerCase().includes(normalizedQuery);
    return matchesAssistive && matchesQuery;
  });

  const getActiveLoansCount = (studentId: string) =>
    borrowings.filter(
      (b) => b.studentId === studentId && b.status !== 'Returned'
    ).length;

  return (
    <div
      role="tabpanel"
      id="panel-students"
      aria-labelledby="tab-students"
      tabIndex={0}
      className="pt-gutter-lg flex flex-col gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-[18px] font-semibold leading-[24px] text-light-primary dark:text-dark-primary">
            Student Directory
          </h2>
          <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Registered undergraduate and postgraduate library members
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div
            role="group"
            aria-label="Filter students"
            className="flex items-center gap-gutter-xs bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-1 rounded"
          >
            <button
              type="button"
              onClick={() => setAssistiveFilter('all')}
              aria-pressed={assistiveFilter === 'all'}
              className={`min-h-[36px] px-gutter-sm rounded font-label text-[13px] font-semibold whitespace-nowrap ${
                assistiveFilter === 'all'
                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              All Students
            </button>
            <button
              type="button"
              onClick={() => setAssistiveFilter('assistive')}
              aria-pressed={assistiveFilter === 'assistive'}
              className={`min-h-[36px] px-gutter-sm rounded font-label text-[13px] font-semibold whitespace-nowrap ${
                assistiveFilter === 'assistive'
                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Assistive-Tech
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenAddStudent}
            className="inline-flex items-center gap-gutter-sm min-h-[44px] px-gutter-lg py-gutter-sm rounded bg-light-secondary text-light-on-secondary font-label text-[14px] font-semibold hover:bg-light-primary whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            <span
              className="material-symbols-outlined text-[20px]"
              aria-hidden="true"
            >
              person_add
            </span>
            <span>Register Student</span>
          </button>
        </div>
      </div>

      {filteredStudents.length === 0 ? (
        <div className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-xl text-center">
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No student records match your current search or filter.
          </p>
        </div>
      ) : (
        <>
          <div className="hidden md:block bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <caption className="sr-only">
                Registered Indian college students with roll numbers,
                departments, years, and contact details
              </caption>
              <thead className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Student Name
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Roll Number
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Department
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Year
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Contact Details
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-gutter-sm font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary"
                  >
                    Accessibility &amp; Loans
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
                {filteredStudents.map((student) => {
                  const activeLoans = getActiveLoansCount(student.id);
                  return (
                    <tr
                      key={student.id}
                      className="hover:bg-light-surface-container-low/50 dark:hover:bg-dark-surface-container/50"
                    >
                      <td className="px-gutter-md py-gutter-md font-label text-[14px] font-semibold text-light-primary dark:text-dark-primary">
                        {student.name}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {student.rollNumber}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                        {student.department}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                        {student.year}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-[14px] text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap">
                        {student.phone}
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <div className="flex flex-wrap items-center gap-gutter-xs">
                          {student.assistiveMember && (
                            <StatusTag
                              variant="info"
                              icon="accessibility_new"
                              label={student.preferredFormat || 'Assistive Tech'}
                            />
                          )}
                          <span className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                            {activeLoans} active {activeLoans === 1 ? 'loan' : 'loans'}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="md:hidden flex flex-col gap-gutter-sm">
            {filteredStudents.map((student) => (
              <article
                key={student.id}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
                    {student.name}
                  </h3>
                  <span className="font-mono text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {student.rollNumber}
                  </span>
                </div>
                <p className="font-body text-[14px] text-light-on-surface dark:text-dark-on-surface">
                  {student.department} · {student.year}
                </p>
                <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {student.phone}
                </p>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
