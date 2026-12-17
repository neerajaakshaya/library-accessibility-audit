import { useState } from 'react';
import { BookLanguage } from '../types/library';

interface BookCoverProps {
  title: string;
  language: BookLanguage;
  coverUrl?: string;
  size?: 'sm' | 'md';
}

const LANGUAGE_ACCENT: Record<BookLanguage, string> = {
  English: 'bg-light-primary text-light-on-primary',
  Hindi: 'bg-light-secondary text-light-on-secondary',
  Tamil: 'bg-light-tertiary text-light-on-tertiary',
  Marathi: 'bg-light-primary-container text-light-on-primary-container',
};

export function BookCover({
  title,
  language,
  coverUrl,
  size = 'sm',
}: BookCoverProps) {
  const [hasError, setHasError] = useState(false);

  const dimensions =
    size === 'md' ? 'w-[56px] h-[76px]' : 'w-[40px] h-14';

  if (coverUrl && !hasError) {
    return (
      <img
        src={coverUrl}
        alt={`Cover of ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${dimensions} object-cover rounded-sm border border-light-outline-variant dark:border-dark-outline-variant shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container`}
      />
    );
  }

  const initials = title
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      aria-label={`Typographic cover for ${title}`}
      className={`${dimensions} rounded-sm border border-light-outline-variant dark:border-dark-outline-variant shrink-0 flex flex-col items-center justify-between p-1 select-none ${LANGUAGE_ACCENT[language]}`}
    >
      <span className="text-[9px] font-mono uppercase tracking-wider opacity-80 leading-none">
        {language.slice(0, 3)}
      </span>
      <span className="font-headline text-[13px] font-bold leading-none">
        {initials || 'BK'}
      </span>
      <span className="w-4 h-[2px] bg-current opacity-40 rounded-sm" />
    </div>
  );
}
