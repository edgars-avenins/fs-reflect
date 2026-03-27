export function num(v: number | null | undefined, digits = 2) {
  if (v === null || v === undefined || Number.isNaN(v)) return "N/A";
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: digits,
  }).format(v);
}