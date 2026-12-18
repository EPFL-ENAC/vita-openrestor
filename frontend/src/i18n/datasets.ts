import type { Messages } from './types';

// Datasets page and its "Download data" dialog. One entry per key, English and French side
// by side. The names of datasets, tracks and splits are proper names: the splits keep their
// English names in French too, because the download command uses them.
export const datasetsMessages = {
    'datasets.title': {
        en: 'Datasets',
        fr: 'Jeux de données',
    },
    'datasets.intro': {
        en: 'Three datasets of 30-second excerpts. Restore the Test split for listening submissions and compute metrics locally on the separate Evaluation split.',
        fr: "Trois jeux de données d'extraits de 30 secondes. Restaurez la partition Test pour les soumissions d'écoute et calculez les métriques en local sur la partition Evaluation, qui est séparée.",
    },
    'datasets.runLocally': {
        en: 'Run and score locally',
        fr: 'Exécuter et évaluer en local',
    },
    'datasets.downloadData': {
        en: 'Download data',
        fr: 'Télécharger les données',
    },
    'datasets.loading': {
        en: 'Loading the datasets…',
        fr: 'Chargement des jeux de données…',
    },
    'datasets.loadError': {
        en: 'The datasets did not load.',
        fr: "Les jeux de données n'ont pas pu être chargés.",
    },
    'datasets.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },
    'datasets.empty': {
        en: 'No dataset is published yet.',
        fr: "Aucun jeu de données n'est encore publié.",
    },

    // Comparison table
    'datasets.table.label': {
        en: 'The datasets compared',
        fr: 'Comparaison des jeux de données',
    },
    'datasets.table.dataset': {
        en: 'Dataset',
        fr: 'Jeu de données',
    },
    'datasets.table.tracks': {
        en: 'Tracks',
        fr: 'Pistes',
    },
    'datasets.table.sourceAudio': {
        en: 'Source audio',
        fr: 'Audio source',
    },
    'datasets.table.size': {
        en: 'Size',
        fr: 'Taille',
    },
    'datasets.table.references': {
        en: 'References',
        fr: 'Références',
    },
    'datasets.table.splits': {
        en: 'Splits',
        fr: 'Partitions',
    },
    'datasets.source.fma.long': {
        en: 'Free Music Archive (FMA)',
        fr: 'Free Music Archive (FMA)',
    },
    'datasets.source.fma.short': {
        en: 'Free Music Archive',
        fr: 'Free Music Archive',
    },
    'datasets.source.internet-archive.long': {
        en: 'Internet Archive, live recordings',
        fr: 'Internet Archive, enregistrements de concerts',
    },
    'datasets.source.internet-archive.short': {
        en: 'Internet Archive',
        fr: 'Internet Archive',
    },
    'datasets.hours': {
        en: '{count} h',
        fr: '{count} h',
    },
    'datasets.seconds': {
        en: '{count} s',
        fr: '{count} s',
    },
    'datasets.references.paired': {
        en: 'Paired clean audio',
        fr: 'Audio propre apparié',
    },
    'datasets.references.listening-only': {
        en: 'Listening only',
        fr: 'Écoute seulement',
    },
    'datasets.split.train.name': {
        en: 'Train',
        fr: 'Train',
    },
    'datasets.split.validation.name': {
        en: 'Validation',
        fr: 'Validation',
    },
    'datasets.split.test.name': {
        en: 'Test',
        fr: 'Test',
    },
    'datasets.split.evaluation.name': {
        en: 'Evaluation',
        fr: 'Evaluation',
    },

    // Dataset card: heading and facts
    'datasets.card.number': {
        en: 'Dataset {number}',
        fr: 'Jeu de données {number}',
    },
    'datasets.card.version': {
        en: 'version {version}',
        fr: 'version {version}',
    },
    'datasets.description.synthetic-simple': {
        en: 'Clean music excerpts, each paired with 19 degraded versions that apply one degradation at a time.',
        fr: 'Des extraits de musique propres, chacun apparié à 19 versions dégradées qui appliquent une seule dégradation à la fois.',
    },
    'datasets.description.synthetic-multiple-blind': {
        en: 'The same clean excerpts, each degraded by several degradations at once, with no class labels.',
        fr: 'Les mêmes extraits propres, chacun dégradé par plusieurs dégradations à la fois, sans étiquette de classe.',
    },
    'datasets.description.live-real': {
        en: 'Live recordings with naturally occurring degradation. There are no paired clean references, so only listening counts on this track.',
        fr: "Des enregistrements de concerts avec une dégradation naturelle. Il n'y a pas de référence propre appariée, donc seule l'écoute compte sur cette piste.",
    },
    'datasets.facts.audio': {
        en: 'Audio',
        fr: 'Audio',
    },
    'datasets.facts.size': {
        en: 'Size',
        fr: 'Taille',
    },
    'datasets.facts.clipLength': {
        en: 'Clip length',
        fr: "Durée d'un extrait",
    },
    'datasets.facts.fullDownload': {
        en: 'Full download',
        fr: 'Téléchargement complet',
    },
    'datasets.facts.format': {
        en: 'Format',
        fr: 'Format',
    },
    'datasets.recordings.clean-music': {
        en: '{hours} h of clean music',
        fr: '{hours} h de musique propre',
    },
    'datasets.recordings.real-recordings': {
        en: '{hours} h of real recordings',
        fr: "{hours} h d'enregistrements réels",
    },

    // Dataset card: audio contents
    'datasets.contents.title': {
        en: 'Audio contents',
        fr: 'Contenu audio',
    },
    'datasets.contents.name.clean': {
        en: 'Clean audio',
        fr: 'Audio propre',
    },
    'datasets.contents.name.degraded': {
        en: 'Degraded audio',
        fr: 'Audio dégradé',
    },
    'datasets.contents.name.natural': {
        en: 'Naturally degraded audio',
        fr: 'Audio dégradé naturellement',
    },
    'datasets.contents.text.synthetic-simple.clean': {
        en: 'The original music excerpts from the Free Music Archive.',
        fr: 'Les extraits de musique originaux du Free Music Archive.',
    },
    'datasets.contents.text.synthetic-simple.degraded': {
        en: 'The same excerpts in 19 separate degradation classes. Each degraded version applies one degradation at a time.',
        fr: 'Les mêmes extraits dans 19 classes de dégradation distinctes. Chaque version dégradée applique une seule dégradation à la fois.',
    },
    'datasets.contents.text.synthetic-multiple-blind.clean': {
        en: 'The original music excerpts provide matching clean references.',
        fr: 'Les extraits de musique originaux servent de références propres correspondantes.',
    },
    'datasets.contents.text.synthetic-multiple-blind.degraded': {
        en: 'Each degraded excerpt combines several degradations at once. A single set without degradation class labels.',
        fr: 'Chaque extrait dégradé combine plusieurs dégradations à la fois. Un seul ensemble, sans étiquette de classe de dégradation.',
    },
    'datasets.contents.text.live-real.natural': {
        en: 'A single set of live recordings with naturally occurring degradation. No paired clean references.',
        fr: "Un seul ensemble d'enregistrements de concerts avec une dégradation naturelle. Aucune référence propre appariée.",
    },

    // Dataset card: tracks
    'datasets.tracks.title': {
        en: 'Track | Tracks',
        fr: 'Piste | Pistes',
    },
    'datasets.tracks.text.ssi': {
        en: 'The model is told the degradation class at inference.',
        fr: "Le modèle reçoit la classe de dégradation à l'inférence.",
    },
    'datasets.tracks.text.ssb': {
        en: 'The class is hidden. The model has to infer it from the audio.',
        fr: "La classe est cachée. Le modèle doit la déduire de l'audio.",
    },
    'datasets.tracks.text.smb': {
        en: 'The model does not receive the degradation details.',
        fr: 'Le modèle ne reçoit pas le détail des dégradations.',
    },
    'datasets.tracks.text.lr': {
        en: 'Real-world degradation, ranked by blind listening only.',
        fr: "Dégradation réelle, classée seulement par écoute à l'aveugle.",
    },

    // Dataset card: degradation classes
    'datasets.classes.title': {
        en: '{count} degradation classes, one at a time',
        fr: '{count} classes de dégradation, une à la fois',
    },
    'datasets.class.spectral-eq': {
        en: 'Spectral EQ',
        fr: 'Égalisation spectrale',
    },
    'datasets.class.smartphone-capture': {
        en: 'Smartphone capture',
        fr: 'Capture au smartphone',
    },
    'datasets.class.low-pass': {
        en: 'Low-pass',
        fr: 'Passe-bas',
    },
    'datasets.class.high-pass': {
        en: 'High-pass',
        fr: 'Passe-haut',
    },
    'datasets.class.compression': {
        en: 'Compression',
        fr: 'Compression',
    },
    'datasets.class.saturation-overdrive': {
        en: 'Saturation / overdrive',
        fr: 'Saturation / overdrive',
    },
    'datasets.class.small-room-reverb': {
        en: 'Small-room reverb',
        fr: 'Réverbération de petite salle',
    },
    'datasets.class.large-room-reverb': {
        en: 'Large-room reverb',
        fr: 'Réverbération de grande salle',
    },
    'datasets.class.mixed-reverb': {
        en: 'Mixed reverb',
        fr: 'Réverbération mixte',
    },
    'datasets.class.real-reverb': {
        en: 'Real reverb',
        fr: 'Réverbération réelle',
    },
    'datasets.class.distant-microphone': {
        en: 'Distant microphone',
        fr: 'Microphone éloigné',
    },
    'datasets.class.noise': {
        en: 'Noise',
        fr: 'Bruit',
    },
    'datasets.class.hum': {
        en: 'Hum',
        fr: 'Ronflement',
    },
    'datasets.class.clicks-crackle': {
        en: 'Clicks / crackle',
        fr: 'Clics / craquements',
    },
    'datasets.class.dropouts-glitches': {
        en: 'Dropouts / glitches',
        fr: 'Coupures / parasites',
    },
    'datasets.class.codec': {
        en: 'Codec',
        fr: 'Codec',
    },
    'datasets.class.stereo-collapse': {
        en: 'Stereo collapse',
        fr: 'Effondrement stéréo',
    },
    'datasets.class.channel-damage': {
        en: 'Channel damage',
        fr: 'Canal endommagé',
    },
    'datasets.class.pitch-speed-instability': {
        en: 'Pitch / speed instability',
        fr: 'Instabilité de hauteur / vitesse',
    },

    // Sample player
    'datasets.sample.label': {
        en: 'Example clip of {dataset}',
        fr: "Extrait d'exemple de {dataset}",
    },
    'datasets.sample.combined': {
        en: 'combined degradations',
        fr: 'dégradations combinées',
    },
    'datasets.sample.source': {
        en: 'Source',
        fr: 'Source',
    },
    'datasets.sample.licence': {
        en: 'Licence',
        fr: 'Licence',
    },
    'datasets.sample.playError': {
        en: 'This clip cannot play.',
        fr: 'Cet extrait ne peut pas être lu.',
    },

    // Splits of a dataset
    'datasets.splits.title': {
        en: 'Splits',
        fr: 'Partitions',
    },
    'datasets.splits.clips': {
        en: '{count} clips',
        fr: '{count} extraits',
    },
    'datasets.splits.separate': {
        en: 'separate',
        fr: 'séparée',
    },
    'datasets.splits.download': {
        en: 'Download the {split} split',
        fr: 'Télécharger la partition {split}',
    },
    'datasets.split.train.use': {
        en: 'Train your restoration model.',
        fr: 'Entraînez votre modèle de restauration.',
    },
    'datasets.split.validation.use': {
        en: 'Tune settings and select your model.',
        fr: 'Ajustez les réglages et choisissez votre modèle.',
    },
    'datasets.split.test.use': {
        en: 'Restore every clip and upload the outputs for listening.',
        fr: "Restaurez chaque extrait et envoyez les résultats pour l'écoute.",
    },
    'datasets.split.evaluation.use': {
        en: 'Compute metrics locally against clean references.',
        fr: 'Calculez les métriques en local par rapport aux références propres.',
    },

    // Download actions of a card
    'datasets.actions.downloadDataset': {
        en: 'Download dataset',
        fr: 'Télécharger le jeu de données',
    },
    'datasets.actions.sampleZip': {
        en: 'Sample ZIP',
        fr: "ZIP d'exemple",
    },
    'datasets.actions.credits': {
        en: 'Credits and licences',
        fr: 'Crédits et licences',
    },
    'datasets.note': {
        en: 'Download dataset gives you a terminal command to copy (full set {size}, requires Python). The sample ZIP downloads directly: one clean/degraded Validation pair.',
        fr: "« Télécharger le jeu de données » vous donne une commande de terminal à copier (ensemble complet de {size}, Python requis). Le ZIP d'exemple se télécharge directement : une paire propre/dégradée de la partition Validation.",
    },

    // Live Real: the clips are rebuilt on the user's machine
    'datasets.rebuild.title': {
        en: 'Reconstruct locally',
        fr: 'Reconstruire en local',
    },
    'datasets.rebuild.text': {
        en: 'The clips are rebuilt on your machine from the Internet Archive recordings. Download dataset gives you the terminal command to copy for each split. Requires Python 3 and FFmpeg.',
        fr: "Les extraits sont reconstruits sur votre machine à partir des enregistrements de l'Internet Archive. « Télécharger le jeu de données » vous donne la commande de terminal à copier pour chaque partition. Python 3 et FFmpeg sont requis.",
    },
    'datasets.rebuild.listen': {
        en: 'Listen on Internet Archive',
        fr: 'Écouter sur Internet Archive',
    },

    // "Download data" dialog
    'datasets.dialog.title': {
        en: 'Download data',
        fr: 'Télécharger les données',
    },
    'datasets.dialog.subtitle': {
        en: 'Choose the splits, then copy the command and run it in a terminal. Requires Python 3.',
        fr: 'Choisissez les partitions, puis copiez la commande et exécutez-la dans un terminal. Python 3 est requis.',
    },
    'datasets.dialog.split.test.perClass': {
        en: '{count} clips per class. Restore every clip.',
        fr: '{count} extraits par classe. Restaurez chaque extrait.',
    },
    'datasets.dialog.split.test.plain': {
        en: '{count} clips. Restore every clip.',
        fr: '{count} extraits. Restaurez chaque extrait.',
    },
    'datasets.dialog.split.test.uncounted': {
        en: 'Restore every clip.',
        fr: 'Restaurez chaque extrait.',
    },
    'datasets.dialog.split.evaluation.paired': {
        en: 'Separate clips with clean references for local metrics.',
        fr: 'Des extraits séparés, avec des références propres pour les métriques locales.',
    },
    'datasets.dialog.split.evaluation.listening-only': {
        en: 'Separate clips. There are no clean references.',
        fr: "Des extraits séparés. Il n'y a pas de référence propre.",
    },
    'datasets.dialog.split.validation': {
        en: '{count} clips. Tune settings and select your model.',
        fr: '{count} extraits. Ajustez les réglages et choisissez votre modèle.',
    },
    'datasets.dialog.split.train': {
        en: '{count} clips. Full download is {size} and requires Python.',
        fr: '{count} extraits. Le téléchargement complet fait {size} et requiert Python.',
    },
    'datasets.dialog.include': {
        en: 'Include the {split} split',
        fr: 'Inclure la partition {split}',
    },
    'datasets.dialog.run': {
        en: 'Run in a terminal',
        fr: 'À exécuter dans un terminal',
    },
    'datasets.dialog.noSplit': {
        en: 'Choose at least one split.',
        fr: 'Choisissez au moins une partition.',
    },
    'datasets.dialog.copy': {
        en: 'Copy command',
        fr: 'Copier la commande',
    },
    'datasets.dialog.copied': {
        en: 'Command copied',
        fr: 'Commande copiée',
    },
} satisfies Messages;
