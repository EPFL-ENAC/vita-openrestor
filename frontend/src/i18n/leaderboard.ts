import type { Messages } from './types';

// Leaderboard page, Studio · My leaderboard, and the leaderboard table that the home page
// shows too. One entry per key, English and French side by side. Names of metrics,
// degradation classes, models and teams are data: they come from the API.
// \u00a0 is a no-break space: the design writes two spaces on each side of a bullet.
export const leaderboardMessages = {
    'leaderboard.title': {
        en: 'Leaderboard',
        fr: 'Classement',
    },
    'leaderboard.lead': {
        en: 'Published model versions, ranked by blind A/B listening. Metrics computed on the Evaluation split sit alongside for reference.',
        fr: "Versions de modèles publiées, classées par écoute A/B à l'aveugle. Les métriques calculées sur la partie Evaluation figurent à côté, à titre de référence.",
    },
    'leaderboard.scope.public': {
        en: 'Public',
        fr: 'Public',
    },
    'leaderboard.scope.workspace': {
        en: 'My workspace',
        fr: 'Mon espace',
    },

    'leaderboard.workspace.title': {
        en: 'My leaderboard',
        fr: 'Mon classement',
    },
    'leaderboard.workspace.lead': {
        en: 'Your model versions next to results from the public leaderboard. Private versions are visible only to you.',
        fr: 'Vos versions de modèles à côté des résultats du classement public. Les versions privées ne sont visibles que par vous.',
    },

    'leaderboard.filters.track': {
        en: 'Track',
        fr: 'Piste',
    },
    'leaderboard.filters.degradation': {
        en: 'Degradation',
        fr: 'Dégradation',
    },
    'leaderboard.filters.overall': {
        en: 'Overall',
        fr: 'Global',
    },
    'leaderboard.filters.find': {
        en: 'Find',
        fr: 'Rechercher',
    },
    'leaderboard.filters.findPlaceholder': {
        en: 'Search models',
        fr: 'Chercher un modèle',
    },
    'leaderboard.filters.latestOnly': {
        en: 'Latest version only',
        fr: 'Dernière version seulement',
    },

    'leaderboard.track.both': {
        en: 'SSI + SSB',
        fr: 'SSI + SSB',
    },
    'leaderboard.track.ssi': {
        en: 'Informed (SSI)',
        fr: 'Informé (SSI)',
    },
    'leaderboard.track.ssb': {
        en: 'Blind (SSB)',
        fr: 'Aveugle (SSB)',
    },
    'leaderboard.track.smb': {
        en: 'Blind (SMB)',
        fr: 'Aveugle (SMB)',
    },
    'leaderboard.track.lr': {
        en: 'Live Real (LR)',
        fr: 'Live Real (LR)',
    },

    'leaderboard.models.compare': {
        en: 'Compare models',
        fr: 'Comparer des modèles',
    },
    'leaderboard.models.compareCount': {
        en: 'Compare models\u00a0\u00a0•\u00a0\u00a0{count}',
        fr: 'Comparer des modèles\u00a0\u00a0•\u00a0\u00a0{count}',
    },
    'leaderboard.models.public': {
        en: 'Public models\u00a0\u00a0•\u00a0\u00a0{count}',
        fr: 'Modèles publics\u00a0\u00a0•\u00a0\u00a0{count}',
    },
    'leaderboard.models.title': {
        en: 'Models to show',
        fr: 'Modèles à afficher',
    },
    'leaderboard.metrics.button': {
        en: 'Metrics\u00a0\u00a0•\u00a0\u00a0{shown} of {total}',
        fr: 'Métriques\u00a0\u00a0•\u00a0\u00a0{shown} sur {total}',
    },
    'leaderboard.metrics.title': {
        en: 'Metric columns',
        fr: 'Colonnes de métriques',
    },

    // The note on the selection: one sentence on the track, then one on the class
    'leaderboard.note.track.both': {
        en: 'Each excerpt has one synthetic degradation. This view pools the informed and the blind track.',
        fr: "Chaque extrait a une dégradation synthétique. Cette vue réunit la piste informée et la piste à l'aveugle.",
    },
    'leaderboard.note.track.ssi': {
        en: 'Each excerpt has one synthetic degradation and the model is told the degradation class.',
        fr: 'Chaque extrait a une dégradation synthétique et le modèle connaît la classe de dégradation.',
    },
    'leaderboard.note.track.ssb': {
        en: 'Each excerpt has one synthetic degradation and the model has to infer it from the audio.',
        fr: "Chaque extrait a une dégradation synthétique et le modèle doit la déduire de l'audio.",
    },
    'leaderboard.note.track.smb': {
        en: 'Each excerpt combines several degradations at once and the model does not receive the degradation details.',
        fr: 'Chaque extrait combine plusieurs dégradations à la fois et le modèle ne reçoit pas le détail des dégradations.',
    },
    'leaderboard.note.track.lr': {
        en: 'Live recordings with naturally occurring degradation. There are no paired clean references, so only listening counts on this track.',
        fr: "Enregistrements en concert avec une dégradation naturelle. Il n'y a pas de référence propre associée, donc seule l'écoute compte sur cette piste.",
    },
    'leaderboard.note.noise': {
        en: 'This view compares clips with added broadband noise.',
        fr: 'Cette vue compare des extraits avec un bruit large bande ajouté.',
    },
    'leaderboard.note.class': {
        en: 'This view compares clips of the class {name}.',
        fr: 'Cette vue compare les extraits de la classe {name}.',
    },
    'leaderboard.note.overall': {
        en: 'This view weights all {count} classes equally; it needs complete results from the same dataset release and metric pack.',
        fr: 'Cette vue donne le même poids aux {count} classes. Elle demande des résultats complets pour la même version du jeu de données et le même lot de métriques.',
    },
    'leaderboard.note.overallHint': {
        en: 'Choose Overall to weight all {count} classes equally; it needs complete results from the same dataset release and metric pack.',
        fr: 'Choisissez Global pour donner le même poids aux {count} classes. Cette vue demande des résultats complets pour la même version du jeu de données et le même lot de métriques.',
    },

    'leaderboard.group.listening': {
        en: 'Blind listening',
        fr: "Écoute à l'aveugle",
    },
    'leaderboard.group.similarity': {
        en: 'Audio similarity',
        fr: 'Similarité audio',
    },
    'leaderboard.group.perceptual': {
        en: 'Perceptual quality',
        fr: 'Qualité perceptive',
    },

    'leaderboard.table.label': {
        en: 'Model versions and their results',
        fr: 'Versions de modèles et leurs résultats',
    },
    'leaderboard.table.rank': {
        en: '#',
        fr: '#',
    },
    'leaderboard.table.model': {
        en: 'Model',
        fr: 'Modèle',
    },
    'leaderboard.table.preference': {
        en: 'Preference',
        fr: 'Préférence',
    },
    'leaderboard.table.votes': {
        en: 'Votes',
        fr: 'Votes',
    },
    'leaderboard.table.notRated': {
        en: 'Not rated',
        fr: 'Non noté',
    },
    'leaderboard.table.sortBy': {
        en: 'Sort by {column}',
        fr: 'Trier par {column}',
    },
    'leaderboard.table.play': {
        en: 'Play {name}',
        fr: 'Lire {name}',
    },
    'leaderboard.table.pause': {
        en: 'Pause {name}',
        fr: 'Mettre {name} en pause',
    },

    'leaderboard.visibility.public': {
        en: 'Public',
        fr: 'Public',
    },
    'leaderboard.visibility.published': {
        en: 'Published',
        fr: 'Publié',
    },
    'leaderboard.visibility.private': {
        en: 'Private',
        fr: 'Privé',
    },

    'leaderboard.legend.best': {
        en: 'Best comparable value in its column',
        fr: 'Meilleure valeur comparable de la colonne',
    },
    'leaderboard.legend.higher': {
        en: '↑ higher is better',
        fr: '↑ plus haut, c’est mieux',
    },
    'leaderboard.legend.lower': {
        en: '↓ lower is better',
        fr: '↓ plus bas, c’est mieux',
    },
    'leaderboard.legend.fictional': {
        en: 'Built-in model scores are fictional. Preference illustrates the rating from blind A/B choices.',
        fr: "Les scores des modèles intégrés sont fictifs. La préférence illustre la note issue des choix A/B à l'aveugle.",
    },

    'leaderboard.state.loading': {
        en: 'Loading the leaderboard…',
        fr: 'Chargement du classement…',
    },
    'leaderboard.state.empty': {
        en: 'No model version matches this selection.',
        fr: 'Aucune version de modèle ne correspond à cette sélection.',
    },
    'leaderboard.state.error': {
        en: 'The leaderboard did not load.',
        fr: "Le classement ne s'est pas chargé.",
    },
    'leaderboard.state.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },
} satisfies Messages;
