export function formatCurrencyIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactIDR(amount: number): string {
  if (amount >= 1_000_000_000) {
    const value = (amount / 1_000_000_000).toFixed(2).replace('.', ',');
    return `Rp ${value} M`;
  }
  if (amount >= 1_000_000) {
    const value = (amount / 1_000_000).toFixed(1).replace('.', ',');
    return `Rp ${value} Jt`;
  }
  return formatCurrencyIDR(amount);
}

export function formatNumberID(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value);
}

export function formatDateID(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}
