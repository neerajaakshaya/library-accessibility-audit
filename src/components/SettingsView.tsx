import { AccessibilitySettings } from '../types/library';

interface SettingsViewProps {
  settings: AccessibilitySettings;
  onUpdateSettings: (next: AccessibilitySettings) => void;
  onResetDemoData: () => void;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onResetDemoData,
}: SettingsViewProps) {
  return (
    <div className="flex flex-col gap-gutter-lg max-w-3xl">
      <div>
        <h2 className="font-title text-[20px] font-semibold text-light-primary dark:text-dark-primary">
          Accessibility &amp; Portal Settings
        </h2>
        <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Configure WCAG 2.2 AA display preferences and campus circulation rules
        </p>
      </div>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
        <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div>
            <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
              High-Contrast Dark Mode
            </h3>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Switch between light institutional canvas and dark low-glare surfaces
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.darkMode}
            onClick={() =>
              onUpdateSettings({ ...settings, darkMode: !settings.darkMode })
            }
            className={`min-h-[44px] px-gutter-md rounded font-label text-[14px] font-semibold whitespace-nowrap ${
              settings.darkMode
                ? 'bg-light-secondary text-light-on-secondary'
                : 'border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary'
            }`}
          >
            {settings.darkMode ? 'Dark Mode On' : 'Light Mode On'}
          </button>
        </div>

        <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div>
            <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
              Large Print Interface (112.5%)
            </h3>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Increase base typography scale across tables, forms, and navigation
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.largePrint}
            onClick={() =>
              onUpdateSettings({
                ...settings,
                largePrint: !settings.largePrint,
              })
            }
            className={`min-h-[44px] px-gutter-md rounded font-label text-[14px] font-semibold whitespace-nowrap ${
              settings.largePrint
                ? 'bg-light-secondary text-light-on-secondary'
                : 'border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary'
            }`}
          >
            {settings.largePrint ? 'Large Print On' : 'Standard Scale'}
          </button>
        </div>

        <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div>
            <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
              Reduce Motion
            </h3>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Disable transitions and animations for vestibular comfort
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.reduceMotion}
            onClick={() =>
              onUpdateSettings({
                ...settings,
                reduceMotion: !settings.reduceMotion,
              })
            }
            className={`min-h-[44px] px-gutter-md rounded font-label text-[14px] font-semibold whitespace-nowrap ${
              settings.reduceMotion
                ? 'bg-light-secondary text-light-on-secondary'
                : 'border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary'
            }`}
          >
            {settings.reduceMotion ? 'Motion Reduced' : 'Standard Motion'}
          </button>
        </div>
      </section>

      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
        <h3 className="font-title text-[16px] font-semibold text-light-primary dark:text-dark-primary">
          Circulation Policy Rules
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="loan-days-input"
              className="font-label text-[13px] font-semibold"
            >
              Standard Loan Period (Days)
            </label>
            <input
              id="loan-days-input"
              type="number"
              min={7}
              max={60}
              value={settings.loanPeriodDays}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  loanPeriodDays: Math.max(1, parseInt(e.target.value, 10) || 14),
                })
              }
              className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container font-mono text-[14px] tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="fine-rate-input"
              className="font-label text-[13px] font-semibold"
            >
              Overdue Fine Rate (₹ / Day)
            </label>
            <input
              id="fine-rate-input"
              type="number"
              min={0}
              max={100}
              value={settings.dailyFineRate}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  dailyFineRate: Math.max(0, parseInt(e.target.value, 10) || 10),
                })
              }
              className="min-h-[44px] px-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-container-lowest dark:bg-dark-surface-container font-mono text-[14px] tabular-nums"
            />
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-gutter-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant rounded-md p-gutter-lg">
        <div>
          <h3 className="font-label text-[15px] font-semibold text-light-primary dark:text-dark-primary">
            Restore Sample Institutional Data
          </h3>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Reset books, students, and borrowing records back to the initial Anna University dataset
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDemoData}
          className="min-h-[44px] px-gutter-md py-gutter-sm rounded border border-light-error dark:border-dark-error text-light-error dark:text-dark-error font-label text-[14px] font-semibold whitespace-nowrap hover:bg-light-error-container dark:hover:bg-dark-error-container"
        >
          Reset Data
        </button>
      </div>
    </div>
  );
}
