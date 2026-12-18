// Small text helpers of the Datasets page

// File size in the unit that keeps it short, as the visitor's language writes it:
// "2.56 TB", "255 GB", "10 MB". Decimal units (1 GB = 1000 MB), as download sizes are given.
export function formatBytes(bytes: number, locale: string): string {
    const units = [
        { unit: 'terabyte', size: 1e12 },
        { unit: 'gigabyte', size: 1e9 },
        { unit: 'megabyte', size: 1e6 },
    ] as const;
    const match = units.find((u) => bytes >= u.size) ?? units[units.length - 1]!;
    return new Intl.NumberFormat(locale, {
        style: 'unit',
        unit: match.unit,
        unitDisplay: 'short',
        maximumFractionDigits: 2,
    }).format(bytes / match.size);
}

// "Bryan Mathys  •  CC BY 4.0": the design sets a bullet with two spaces on each side.
// Show the result in an element that keeps white space (white-space: pre).
export function joinBullet(...parts: string[]): string {
    return parts.join('  •  ');
}
