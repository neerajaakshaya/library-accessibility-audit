interface StatusTagProps {
  variant: 'success' | 'warning' | 'error' | 'info';
  icon: string;
  label: string;
}

const VARIANT_CLASSES: Record<StatusTagProps['variant'], string> = {
  success:
    'bg-success-container text-on-success-container dark:bg-emerald-950/80 dark:text-emerald-200 dark:border dark:border-emerald-800/70',
  warning:
    'bg-warning-container text-on-warning-container dark:bg-amber-950/80 dark:text-amber-200 dark:border dark:border-amber-800/70',
  error:
    'bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container dark:border dark:border-red-800/70',
  info:
    'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container',
};

export function StatusTag({ variant, icon, label }: StatusTagProps) {
  return (
    <span
      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded text-[12px] font-semibold leading-4 whitespace-nowrap shrink-0 ${VARIANT_CLASSES[variant]}`}
    >
      <span
        className="material-symbols-outlined text-[15px]"
        aria-hidden="true"
      >
        {icon}
      </span>
      <span>{label}</span>
    </span>
  );
}
