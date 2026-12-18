import { formatDate } from 'src/utils/format';

// A date in a sentence: the "today" text when the date is the server's date, the text with
// the formatted date otherwise. `textFor` gets the date as the visitor's language writes it.
export function dayText(
    iso: string,
    today: string,
    locale: string,
    texts: { today: string; on: (date: string) => string },
): string {
    return iso === today ? texts.today : texts.on(formatDate(iso, locale));
}
