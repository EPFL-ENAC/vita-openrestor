// Dates and numbers as the visitor's language writes them. `locale` is the i18n locale.

// "Dec 8, 2026" from an ISO date
export function formatDate(iso: string, locale: string): string {
    return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(iso));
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
