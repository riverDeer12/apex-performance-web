// Weeks of a month for a Monday-first calendar, days outside it are null.
export function monthWeeks(year: number, month: number): (Date | null)[][] {
    const first = new Date(year, month, 1);
    const leading = (first.getDay() + 6) % 7;
    const length = new Date(year, month + 1, 0).getDate();
    const days: (Date | null)[] = Array(leading).fill(null);
    for (let day = 1; day <= length; day++) {
        days.push(new Date(year, month, day));
    }
    while (days.length % 7 !== 0) {
        days.push(null);
    }
    const weeks: (Date | null)[][] = [];
    for (let index = 0; index < days.length; index += 7) {
        weeks.push(days.slice(index, index + 7));
    }
    return weeks;
}

// "2026-12-21" in the browser's time zone, the key of a calendar day.
export function dayKey(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

// Short weekday names from Monday, e.g. "pon", "uto" in Croatian.
export function weekdayNames(locale: string): string[] {
    const format = new Intl.DateTimeFormat(locale, { weekday: "short" });
    // 5 January 2026 is a Monday.
    return Array.from({ length: 7 }, (_, index) => format.format(new Date(2026, 0, 5 + index)));
}

// "Prosinac 2026." style month title in the given locale, capitalised.
export function monthTitle(year: number, month: number, locale: string): string {
    const text = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(year, month, 1));
    return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
}
