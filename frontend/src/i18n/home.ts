import type { Messages } from './types';

// Home page. One entry per key, English and French side by side.
export const homeMessages = {
    'home.startListening': {
        en: 'Start listening',
        fr: 'Commencer à écouter',
    },

    'home.hero.title': {
        en: 'Which one sounds better?',
        fr: 'Lequel sonne le mieux ?',
    },
    'home.hero.lead': {
        en: 'OpenRestor ranks music restoration models by blind listening. Listeners hear two restorations of the same damaged recording, without names, and pick one. Objective metrics sit next to the ranking for reference.',
        fr: "OpenRestor classe les modèles de restauration musicale par écoute à l'aveugle. Les auditeurs entendent deux restaurations du même enregistrement abîmé, sans les noms, et en choisissent une. Les métriques objectives figurent à côté du classement, à titre de référence.",
    },
    'home.hero.exploreDatasets': {
        en: 'Explore datasets',
        fr: 'Voir les jeux de données',
    },
    'home.hero.submitModel': {
        en: 'Submit a model',
        fr: 'Soumettre un modèle',
    },

    'home.round.label': {
        en: 'Try one round',
        fr: 'Essayer une manche',
    },
    'home.round.overline': {
        en: 'Try one round',
        fr: 'Essayez une manche',
    },
    'home.round.versionsNote': {
        en: '{seconds} s, the same recording in three versions',
        fr: '{seconds} s, le même enregistrement en trois versions',
    },
    'home.round.namesHidden': {
        en: 'Names stay hidden until you vote',
        fr: "Les noms restent cachés jusqu'à votre vote",
    },
    'home.round.versions': {
        en: 'Versions of the recording',
        fr: "Versions de l'enregistrement",
    },
    'home.round.input': {
        en: 'Degraded input',
        fr: 'Entrée dégradée',
    },
    'home.round.restorationA': {
        en: 'Restoration A',
        fr: 'Restauration A',
    },
    'home.round.restorationB': {
        en: 'Restoration B',
        fr: 'Restauration B',
    },
    'home.round.playing': {
        en: 'Playing',
        fr: 'En lecture',
    },
    'home.round.keyboard': {
        en: 'Keyboard',
        fr: 'Clavier',
    },
    'home.round.keySpace': {
        en: 'Space',
        fr: 'Espace',
    },
    'home.round.keyEnter': {
        en: 'Enter',
        fr: 'Entrée',
    },
    'home.round.switchTrack': {
        en: 'Switch track',
        fr: 'Changer de piste',
    },
    'home.round.playPause': {
        en: 'Play / pause',
        fr: 'Lecture / pause',
    },
    'home.round.confirm': {
        en: 'Confirm your pick',
        fr: 'Confirmer votre choix',
    },
    'home.round.question': {
        en: 'Which sounds better?',
        fr: 'Lequel sonne le mieux ?',
    },
    'home.round.aBetter': {
        en: 'A is better',
        fr: 'A est meilleur',
    },
    'home.round.bBetter': {
        en: 'B is better',
        fr: 'B est meilleur',
    },
    'home.round.tie': {
        en: 'Tie',
        fr: 'Égalité',
    },
    'home.round.openArena': {
        en: 'Open the Arena',
        fr: "Ouvrir l'Arena",
    },
    'home.round.submitArena': {
        en: 'Submit and continue to the Arena',
        fr: "Envoyer et continuer vers l'Arena",
    },

    'home.stats.datasets': {
        en: 'Datasets',
        fr: 'Jeux de données',
    },
    'home.stats.datasetsNote': {
        en: 'version {version}',
        fr: 'version {version}',
    },
    'home.stats.tracks': {
        en: 'Tracks',
        fr: 'Pistes',
    },
    'home.stats.tracksNote': {
        en: 'informed, blind, real',
        fr: 'informée, aveugle, réelle',
    },
    'home.stats.classes': {
        en: 'Degradation classes',
        fr: 'Classes de dégradation',
    },
    'home.stats.classesNote': {
        en: 'in Synthetic Simple',
        fr: 'dans Synthetic Simple',
    },
    'home.stats.testClips': {
        en: 'Test clips',
        fr: 'Extraits de test',
    },
    'home.stats.testClipsNote': {
        en: 'per Synthetic Simple class',
        fr: 'par classe de Synthetic Simple',
    },
    'home.stats.versions': {
        en: 'Published versions',
        fr: 'Versions publiées',
    },
    'home.stats.versionsNote': {
        en: '{count} with a rating',
        fr: '{count} avec une note',
    },
    'home.stats.votes': {
        en: 'Blind votes',
        fr: "Votes à l'aveugle",
    },
    'home.stats.votesNote': {
        en: 'pairwise comparisons',
        fr: 'comparaisons par paires',
    },

    'home.takePart.title': {
        en: 'Two ways to take part',
        fr: 'Deux façons de participer',
    },
    'home.takePart.lead': {
        en: 'Lend your ears, or put your model to the test.',
        fr: 'Prêtez vos oreilles, ou mettez votre modèle à l’épreuve.',
    },
    'home.takePart.or': {
        en: 'or',
        fr: 'ou',
    },
    'home.takePart.howItWorks': {
        en: 'How it works',
        fr: 'Comment ça marche',
    },
    'home.takePart.listen.audience': {
        en: 'For listeners',
        fr: 'Pour les auditeurs',
    },
    'home.takePart.listen.badge': {
        en: 'No account needed',
        fr: 'Sans compte',
    },
    'home.takePart.listen.title': {
        en: 'Listen and vote',
        fr: 'Écouter et voter',
    },
    'home.takePart.listen.text': {
        en: 'Hear two anonymous restorations of the same clip and pick the one that sounds better. No account, nothing to install.',
        fr: 'Écoutez deux restaurations anonymes du même extrait et choisissez celle qui sonne le mieux. Pas de compte, rien à installer.',
    },
    'home.takePart.listen.step1.title': {
        en: 'Press play',
        fr: 'Lancez la lecture',
    },
    'home.takePart.listen.step1.text': {
        en: 'A 30-second clip loops. No account needed, and nothing to install.',
        fr: 'Un extrait de 30 secondes tourne en boucle. Pas de compte, et rien à installer.',
    },
    'home.takePart.listen.step2.title': {
        en: 'Compare A and B',
        fr: 'Comparez A et B',
    },
    'home.takePart.listen.step2.text': {
        en: 'Switch freely between the two restorations. The degraded input is there if you want it.',
        fr: "Passez librement d'une restauration à l'autre. L'entrée dégradée est là si vous le voulez.",
    },
    'home.takePart.listen.step3.title': {
        en: 'Pick one, or call a tie',
        fr: 'Choisissez, ou déclarez une égalité',
    },
    'home.takePart.listen.step3.text': {
        en: 'Each side needs at least a second of listening before you can confirm.',
        fr: "Chaque côté demande au moins une seconde d'écoute avant la confirmation.",
    },
    'home.takePart.listen.step4.title': {
        en: 'See what you heard',
        fr: 'Voyez ce que vous avez entendu',
    },
    'home.takePart.listen.step4.text': {
        en: 'Names, metrics and how other listeners split appear once your vote is in.',
        fr: 'Les noms, les métriques et le choix des autres auditeurs apparaissent après votre vote.',
    },
    'home.takePart.submit.audience': {
        en: 'For researchers',
        fr: 'Pour les chercheurs',
    },
    'home.takePart.submit.badge': {
        en: 'Private until you publish',
        fr: "Privé jusqu'à la publication",
    },
    'home.takePart.submit.title': {
        en: 'Submit a model',
        fr: 'Soumettre un modèle',
    },
    'home.takePart.submit.text': {
        en: 'Run your model on the shared datasets, upload the results privately, and publish to the leaderboard when you are ready.',
        fr: 'Faites tourner votre modèle sur les jeux de données communs, téléversez les résultats en privé, et publiez au classement quand vous êtes prêt.',
    },
    'home.takePart.submit.protocol': {
        en: 'Read the evaluation protocol',
        fr: "Lire le protocole d'évaluation",
    },
    'home.takePart.submit.account': {
        en: 'Create an account',
        fr: 'Créer un compte',
    },
    'home.takePart.submit.step1.title': {
        en: 'Download a track',
        fr: 'Téléchargez une piste',
    },
    'home.takePart.submit.step1.text': {
        en: 'Get the Test inputs and the files for local Evaluation from Datasets.',
        fr: "Récupérez les entrées Test et les fichiers pour l'Evaluation locale dans Jeux de données.",
    },
    'home.takePart.submit.step2.title': {
        en: 'Run locally',
        fr: 'Lancez en local',
    },
    'home.takePart.submit.step2.text': {
        en: 'Restore Test clips for listening and compute metrics on Evaluation for synthetic tracks.',
        fr: "Restaurez les extraits Test pour l'écoute et calculez les métriques sur Evaluation pour les pistes synthétiques.",
    },
    'home.takePart.submit.step3.title': {
        en: 'Upload privately',
        fr: 'Téléversez en privé',
    },
    'home.takePart.submit.step3.text': {
        en: 'Create a model card in your Studio and upload the exported metrics and restored Test audio.',
        fr: "Créez une fiche de modèle dans votre Studio et téléversez les métriques exportées et l'audio Test restauré.",
    },
    'home.takePart.submit.step4.title': {
        en: 'Review or publish',
        fr: 'Faites relire ou publiez',
    },
    'home.takePart.submit.step4.text': {
        en: 'Send a blind link to reviewers, or publish to the leaderboard. Publishing needs public code.',
        fr: 'Envoyez un lien anonyme aux relecteurs, ou publiez au classement. La publication demande un code public.',
    },

    'home.leaderboard.title': {
        en: 'Leaderboard',
        fr: 'Classement',
    },
    'home.leaderboard.about.synthetic-simple': {
        en: 'One degradation at a time, 19 classes, built on Free Music Archive music. 201 h of clean audio.',
        fr: 'Une dégradation à la fois, 19 classes, sur de la musique du Free Music Archive. 201 h d’audio propre.',
    },
    'home.leaderboard.about.synthetic-multiple-blind': {
        en: 'Several degradations at once, no class labels, built on Free Music Archive music. 201 h of clean audio.',
        fr: 'Plusieurs dégradations à la fois, sans étiquette de classe, sur de la musique du Free Music Archive. 201 h d’audio propre.',
    },
    'home.leaderboard.about.live-real': {
        en: 'Live recordings with natural degradation, from the Internet Archive. Ranked by blind listening only.',
        fr: "Enregistrements en concert avec une dégradation naturelle, issus de l'Internet Archive. Classés par écoute à l'aveugle seulement.",
    },
    'home.leaderboard.datasetDetails': {
        en: 'Dataset details',
        fr: 'Détails du jeu de données',
    },
    'home.leaderboard.full': {
        en: 'Full leaderboard',
        fr: 'Classement complet',
    },
    'home.leaderboard.previewClass': {
        en: 'Preview, {name} test clip',
        fr: 'Aperçu, extrait de test {name}',
    },
    'home.leaderboard.preview': {
        en: 'Preview, test clip',
        fr: 'Aperçu, extrait de test',
    },

    'home.state.loading': {
        en: 'Loading…',
        fr: 'Chargement…',
    },
    'home.state.error': {
        en: 'This part of the page did not load.',
        fr: "Cette partie de la page ne s'est pas chargée.",
    },
} satisfies Messages;
