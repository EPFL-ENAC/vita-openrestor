// Dates and numbers as the visitor's language writes them. `locale` is the i18n locale.

const DATE_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

// "Dec 8, 2026" from an ISO date or date-time. `new Date('2026-12-08')` is UTC midnight, which
// is the day before west of UTC: a date without a time is a calendar day in local time.
export function formatDate(iso: string, locale: string): string {
    const parts = DATE_ONLY.exec(iso);
    const date = parts
        ? new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]))
        : new Date(iso);
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date);
}

// "1,284"
export function formatNumber(value: number, locale: string): string {
    return new Intl.NumberFormat(locale).format(value);
}

// A metric with a fixed number of decimals: "16.10"
export function formatDecimal(value: number, decimals: number, locale: string): string {
    return new Intl.NumberFormat(locale, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    }).format(value);
}
