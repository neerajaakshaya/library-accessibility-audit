export function formatIndianDate(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function addDaysToIndianDate(days: number): string {
  const target = new Date();
  target.setDate(target.getDate() + days);
  return formatIndianDate(target);
}

export function formatRupees(amount: number, includeDecimals = false): string {
  if (includeDecimals) {
    return `₹${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function isValidIsbn13(isbn: string): boolean {
  const digits = isbn.replace(/[^0-9]/g, '');
  return digits.length === 13;
}

export function downloadCsv(filename: string, rows: string[][]): void {
  const escaped = rows
    .map((row) =>
      row
        .map((cell) => {
          const s = String(cell ?? '');
          if (s.includes(',') || s.includes('"') || s.includes('\n')) {
            return `"${s.replace(/"/g, '""')}"`;
          }
          return s;
        })
        .join(',')
    )
    .join('\n');

  const blob = new Blob([escaped], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
