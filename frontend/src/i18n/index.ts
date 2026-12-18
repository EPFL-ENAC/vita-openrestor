// Texts, one file per page or group of pages in this folder: each entry is a flat, dotted key
// (the path passed to t(), e.g. t('leaderboard.table.model')) with its English and French
// versions side by side. Placeholders ({n}) and plural forms ('one | many') follow vue-i18n's
// syntax, so a literal @, {, } or | in a text must be written as {'@'}, {'{'}, {'}'} or {'|'}.
// Adding a text: add one entry, in both languages, to the file of the page that shows it
// (common.ts when several pages share it).
import { accountMessages } from './account';
import { arenaMessages } from './arena';
import { commonMessages } from './common';
import { datasetsMessages } from './datasets';
import { docsMessages } from './docs';
import { homeMessages } from './home';
import { leaderboardMessages } from './leaderboard';
import { modelMessages } from './model';
import { shareMessages } from './share';
import { signinMessages } from './signin';
import { studioMessages } from './studio';

const messages = {
    ...commonMessages,
    ...accountMessages,
    ...arenaMessages,
    ...datasetsMessages,
    ...docsMessages,
    ...homeMessages,
    ...leaderboardMessages,
    ...modelMessages,
    ...shareMessages,
    ...signinMessages,
    ...studioMessages,
};

export type MessageKey = keyof typeof messages;

// vue-i18n wants one message object per locale: pick each language out of the flat list.
// The keys stay flat: vue-i18n looks a message up by its whole key when the dotted path
// leads nowhere.
function forLanguage(language: 'en' | 'fr'): Record<MessageKey, string> {
    return Object.fromEntries(
        Object.entries(messages).map(([key, text]) => [key, text[language]]),
    ) as Record<MessageKey, string>;
}

export default {
    'en-US': forLanguage('en'),
    fr: forLanguage('fr'),
};
