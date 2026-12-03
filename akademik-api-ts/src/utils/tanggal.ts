// "2026-12-07" -> Date (UTC, tanpa jam) untuk kolom DATE
export function toDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

// Date -> "2026-12-07"
export function formatTanggal(value: Date): string {
  return value.toISOString().slice(0, 10);
}
