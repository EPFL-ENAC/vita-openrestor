import type { Messages } from './types';

// The model card page (/models/:versionId) and its "All metrics" dialog. Names of models,
// teams, clips, tracks, degradation classes and metrics come from the API, not from here.
// \u00a0 is a no-break space: it keeps the wider gap around a bullet, as in the design.
export const modelMessages = {
    'model.loading': {
        en: 'Loading the model card…',
        fr: 'Chargement de la fiche du modèle…',
    },
    'model.error.title': {
        en: 'The model card did not load',
        fr: "La fiche du modèle n'a pas pu être chargée",
    },
    'model.error.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },
    'model.notFound.title': {
        en: 'Model not found',
        fr: 'Modèle introuvable',
    },
    'model.notFound.body': {
        en: 'No published model version has this address. A private version is visible only to its owner.',
        fr: "Aucune version de modèle publiée n'a cette adresse. Une version privée n'est visible que par son propriétaire.",
    },
    'model.notFound.back': {
        en: 'Back to the leaderboard',
        fr: 'Retour au classement',
    },

    // Bar that only the owner of the version sees
    'model.owner.published': {
        en: 'You own this model. It is published.',
        fr: 'Ce modèle vous appartient. Il est publié.',
    },
    'model.owner.private': {
        en: 'You own this model. It is private.',
        fr: 'Ce modèle vous appartient. Il est privé.',
    },
    'model.owner.update': {
        en: 'Add or update results',
        fr: 'Ajouter ou mettre à jour des résultats',
    },
    'model.owner.share': {
        en: 'Share result',
        fr: 'Partager le résultat',
    },
    'model.owner.more': {
        en: 'More',
        fr: 'Plus',
    },

    'model.breadcrumb.label': {
        en: 'Breadcrumb',
        fr: "Fil d'Ariane",
    },
    'model.breadcrumb.leaderboard': {
        en: 'Leaderboard',
        fr: 'Classement',
    },

    'model.badge.published': {
        en: 'Published',
        fr: 'Publié',
    },
    'model.badge.private': {
        en: 'Private',
        fr: 'Privé',
    },
    'model.updated': {
        en: 'updated {date}',
        fr: 'mis à jour le {date}',
    },
    'model.link.code': {
        en: 'Source code',
        fr: 'Code source',
    },
    'model.link.weights': {
        en: 'Model weights',
        fr: 'Poids du modèle',
    },
    'model.link.paper': {
        en: 'Paper',
        fr: 'Article',
    },

    // The four key numbers next to the name
    'model.stat.rank': {
        en: 'Rank',
        fr: 'Rang',
    },
    'model.stat.rankValue': {
        en: '#{rank}',
        fr: 'n° {rank}',
    },
    'model.stat.rankNote': {
        en: 'of {count} on {track}, {scope}',
        fr: 'sur {count} en {track}, {scope}',
    },
    'model.stat.rankNone': {
        en: 'not on the public leaderboard',
        fr: 'hors du classement public',
    },
    'model.stat.preference': {
        en: 'Preference',
        fr: 'Préférence',
    },
    'model.stat.votes': {
        en: '{count} blind vote | {count} blind votes',
        fr: "{count} vote à l'aveugle | {count} votes à l'aveugle",
    },
    'model.stat.notRated': {
        en: 'not rated yet',
        fr: 'pas encore noté',
    },
    'model.stat.higher': {
        en: 'higher is better',
        fr: 'plus haut est mieux',
    },
    'model.stat.lower': {
        en: 'lower is better',
        fr: 'plus bas est mieux',
    },
    'model.stat.coverage': {
        en: 'Coverage',
        fr: 'Couverture',
    },
    'model.stat.coverageValue': {
        en: '{complete} / {total}',
        fr: '{complete} / {total}',
    },
    'model.stat.coverageNote': {
        en: 'classes complete',
        fr: 'classes complètes',
    },
    // A number that does not exist yet
    'model.stat.none': {
        en: '–',
        fr: '–',
    },
    'model.stat.withUnit': {
        en: '{value} {unit}',
        fr: '{value} {unit}',
    },

    'model.tab.label': {
        en: 'Sections of the model card',
        fr: 'Sections de la fiche du modèle',
    },
    'model.tab.listen': {
        en: 'Listen',
        fr: 'Écouter',
    },
    'model.tab.metrics': {
        en: 'Metrics',
        fr: 'Métriques',
    },
    'model.tab.details': {
        en: 'Details',
        fr: 'Détails',
    },

    // Row of chips that chooses the degradation class of the results
    'model.scope.label': {
        en: 'Result',
        fr: 'Résultat',
    },
    'model.scope.overall': {
        en: 'Overall',
        fr: 'Global',
    },
    'model.scope.more': {
        en: '+{count} more',
        fr: '+{count} de plus',
    },
    'model.scope.fewer': {
        en: 'Show fewer',
        fr: 'Afficher moins',
    },
    'model.metrics.viewAll': {
        en: 'View all {count} metrics',
        fr: 'Voir les {count} métriques',
    },
    'model.metrics.all': {
        en: 'All {count} metrics',
        fr: 'Les {count} métriques',
    },

    'model.listen.title': {
        en: 'Test listening pairs',
        fr: "Paires d'écoute Test",
    },
    'model.listen.subtitle': {
        en: 'The same ten Test clips for every model on this track, so you always compare like with like.',
        fr: 'Les dix mêmes extraits Test pour chaque modèle de cette piste : vous comparez toujours ce qui est comparable.',
    },
    'model.pair.position': {
        en: 'Pair {index} of {count}',
        fr: 'Paire {index} sur {count}',
    },
    'model.pair.attribution': {
        en: '{source}\u00a0 •\u00a0 {licence}',
        fr: '{source}\u00a0 •\u00a0 {licence}',
    },
    'model.pair.source': {
        en: 'Source',
        fr: 'Source',
    },
    'model.pair.licence': {
        en: 'Licence',
        fr: 'Licence',
    },
    'model.pair.version': {
        en: 'Version that plays',
        fr: 'Version en lecture',
    },
    'model.pair.time': {
        en: '{current} / {total}',
        fr: '{current} / {total}',
    },
    'model.pair.seek': {
        en: 'Position in the clip',
        fr: "Position dans l'extrait",
    },
    'model.pair.seekValue': {
        en: '{current} of {total}',
        fr: '{current} sur {total}',
    },
    'model.pair.note': {
        en: 'Synchronised and unnormalised: switching between input and restoration keeps the playback position.',
        fr: "Synchronisé et non normalisé : passer de l'entrée à la restauration garde la position de lecture.",
    },
    'model.pair.play': {
        en: 'Play {clip}',
        fr: 'Lire {clip}',
    },
    'model.pair.pause': {
        en: 'Pause {clip}',
        fr: 'Mettre {clip} en pause',
    },
    'model.pair.openSource': {
        en: 'Open the source of {clip}',
        fr: 'Ouvrir la source de {clip}',
    },
    'model.pairs.showAll': {
        en: 'Show all {count} pairs',
        fr: 'Afficher les {count} paires',
    },
    'model.pairs.showFewer': {
        en: 'Show fewer pairs',
        fr: 'Afficher moins de paires',
    },
    // Title and second line of the player bar
    'model.player.title': {
        en: '{name}\u00a0 •\u00a0 {clip}',
        fr: '{name}\u00a0 •\u00a0 {clip}',
    },

    'model.keyMetrics.title': {
        en: 'Key metrics',
        fr: 'Métriques clés',
    },
    'model.keyMetrics.rank': {
        en: '#{rank}',
        fr: 'n° {rank}',
    },
    'model.keyMetrics.note.preference': {
        en: 'Blind A/B rating, higher is better',
        fr: "Note A/B à l'aveugle, plus haut est mieux",
    },
    'model.keyMetrics.note.si_sdr_db': {
        en: 'dB, higher is better',
        fr: 'dB, plus haut est mieux',
    },
    'model.keyMetrics.note.log_mel': {
        en: 'Lower is better',
        fr: 'Plus bas est mieux',
    },
    'model.keyMetrics.note.zimtohrli': {
        en: 'Distance, lower is better',
        fr: 'Distance, plus bas est mieux',
    },
    'model.keyMetrics.note.visqol': {
        en: 'MOS scale, higher is better',
        fr: 'Échelle MOS, plus haut est mieux',
    },
    'model.keyMetrics.note.audiobox_pq': {
        en: 'Higher is better',
        fr: 'Plus haut est mieux',
    },

    'model.about.title': {
        en: 'About this result',
        fr: 'À propos de ce résultat',
    },
    'model.about.track': {
        en: 'Track',
        fr: 'Piste',
    },
    'model.about.dataset': {
        en: 'Dataset',
        fr: 'Jeu de données',
    },
    'model.about.datasetValue': {
        en: '{dataset} v{version}',
        fr: '{dataset} v{version}',
    },
    'model.about.testOutputs': {
        en: 'Test outputs',
        fr: 'Sorties Test',
    },
    'model.about.testOutputsPerClass': {
        en: '{received} / {expected} clips per class',
        fr: '{received} / {expected} extraits par classe',
    },
    'model.about.testOutputsTotal': {
        en: '{received} / {expected} clips',
        fr: '{received} / {expected} extraits',
    },
    'model.about.metrics': {
        en: 'Metrics',
        fr: 'Métriques',
    },
    'model.about.metricsValue': {
        en: 'From the participant’s evaluation_metrics.json, full Evaluation split',
        fr: 'Du fichier evaluation_metrics.json du participant, partition Evaluation complète',
    },
    'model.about.metricsPending': {
        en: 'Not uploaded yet',
        fr: 'Pas encore envoyées',
    },
    'model.about.demoAudio': {
        en: 'Demo audio',
        fr: 'Audio de démonstration',
    },
    'model.about.studies': {
        en: 'Listening studies',
        fr: "Études d'écoute",
    },
    'model.about.studiesValue': {
        en: '{active} active, {votes} votes',
        fr: '{active} en cours, {votes} votes',
    },
    'model.about.studiesNone': {
        en: 'None',
        fr: 'Aucune',
    },

    'model.details.links': {
        en: 'Links',
        fr: 'Liens',
    },
    'model.details.noLinks': {
        en: 'This version has no public link yet.',
        fr: "Cette version n'a pas encore de lien public.",
    },

    // The metric report: page tab and dialog
    'model.metrics.group.audio_similarity': {
        en: 'Audio similarity',
        fr: 'Similarité audio',
    },
    'model.metrics.group.perceptual_quality': {
        en: 'Perceptual quality',
        fr: 'Qualité perceptive',
    },
    'model.metrics.group.signal_diagnostics': {
        en: 'Signal diagnostics',
        fr: 'Diagnostics du signal',
    },
    'model.metrics.higher': {
        en: 'Higher is better',
        fr: 'Plus haut est mieux',
    },
    'model.metrics.lower': {
        en: 'Lower is better',
        fr: 'Plus bas est mieux',
    },
    'model.metrics.legend': {
        en: '↑ higher is better, ↓ lower is better. MAD is exported as the negative logarithm of the MAUVE score. Zimtohrli and KAD are distances; ViSQOL uses a MOS scale.',
        fr: '↑ plus haut est mieux, ↓ plus bas est mieux. MAD est exporté comme le logarithme négatif du score MAUVE. Zimtohrli et KAD sont des distances ; ViSQOL utilise une échelle MOS.',
    },
    'model.metrics.download': {
        en: 'Download JSON',
        fr: 'Télécharger le JSON',
    },
    'model.dialog.title': {
        en: 'All metrics\u00a0 •\u00a0 {name}',
        fr: 'Toutes les métriques\u00a0 •\u00a0 {name}',
    },
    'model.dialog.subtitle': {
        en: '{track}, {scope}. Restored values from the Evaluation report. Unreported values stay blank.',
        fr: '{track}, {scope}. Valeurs restaurées du rapport Evaluation. Les valeurs absentes du rapport restent vides.',
    },
    'model.dialog.close': {
        en: 'Close',
        fr: 'Fermer',
    },

    // A private card whose owner uploaded nothing yet
    'model.empty.title': {
        en: 'No results yet',
        fr: 'Pas encore de résultats',
    },
    'model.empty.body': {
        en: 'Upload restored_test.zip and evaluation_metrics.json from the same export. Only you can see this card.',
        fr: 'Envoyez restored_test.zip et evaluation_metrics.json du même export. Vous seul pouvez voir cette fiche.',
    },
    'model.empty.upload': {
        en: 'Upload results',
        fr: 'Envoyer des résultats',
    },
    'model.empty.protocol': {
        en: 'Read the evaluation protocol',
        fr: "Lire le protocole d'évaluation",
    },
} satisfies Messages;
