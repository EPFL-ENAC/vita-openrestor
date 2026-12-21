import type { Messages } from './types';

// The "Share result" dialog, opened from the model card and from the Studio, and the page
// that a shared link opens
export const shareMessages = {
    'share.title': {
        en: 'Share result',
        fr: 'Partager le résultat',
    },
    'share.subtitle': {
        en: 'Create a read-only preview of the model card, with its audio and metrics.',
        fr: 'Créez un aperçu en lecture seule de la fiche du modèle, avec son audio et ses métriques.',
    },
    'share.anonymize.title': {
        en: 'Anonymize model card',
        fr: 'Anonymiser la fiche du modèle',
    },
    'share.anonymize.text': {
        en: 'Hide its name, version, team and provenance links in the shared view. Use this for paper reviewers.',
        fr: "Masquez son nom, sa version, son équipe et ses liens de provenance dans la vue partagée. À utiliser pour les relecteurs d'articles.",
    },
    'share.link.label': {
        en: 'Preview link',
        fr: "Lien d'aperçu",
    },
    'share.link.loading': {
        en: 'Creating the link…',
        fr: 'Création du lien…',
    },
    'share.link.error': {
        en: 'The link could not be created. Close the dialog and try again.',
        fr: "Le lien n'a pas pu être créé. Fermez la fenêtre et réessayez.",
    },
    'share.copy': {
        en: 'Copy',
        fr: 'Copier',
    },
    'share.copied': {
        en: 'Copied',
        fr: 'Copié',
    },
    'share.revokeHint': {
        en: 'You can revoke this link at any time under Account, Shared links.',
        fr: 'Vous pouvez révoquer ce lien à tout moment dans Compte, Liens partagés.',
    },
    'share.done': {
        en: 'Done',
        fr: 'Terminé',
    },

    'share.page.loading': {
        en: 'Opening the shared result…',
        fr: 'Ouverture du résultat partagé…',
    },
    'share.page.invalid.title': {
        en: 'This link does not work',
        fr: 'Ce lien ne fonctionne pas',
    },
    'share.page.invalid.text': {
        en: 'The link is incomplete, or its owner revoked it.',
        fr: "Le lien est incomplet, ou son propriétaire l'a révoqué.",
    },
    'share.page.leaderboard': {
        en: 'Go to the leaderboard',
        fr: 'Aller au Leaderboard',
    },
} satisfies Messages;
