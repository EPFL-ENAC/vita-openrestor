import type { Messages } from './types';

// The documentation: evaluation protocol, about page and privacy notice. One entry per key,
// English and French side by side. The names of its pages in the navigation are the
// 'docs.nav.*' keys in common.ts. Terminal commands, file names and the citation entry are
// code: they are constants in the pages, not texts.
// The names of the splits (Train, Validation, Test, Evaluation), datasets and tracks are
// proper names: they stay in English.
export const docsMessages = {
    'docs.navLabel': {
        en: 'Documentation',
        fr: 'Documentation',
    },
    'docs.onThisPage': {
        en: 'On this page',
        fr: 'Sur cette page',
    },
    'docs.group.start': {
        en: 'Get started',
        fr: 'Pour commencer',
    },
    'docs.group.tools': {
        en: 'Tools',
        fr: 'Outils',
    },
    'docs.group.project': {
        en: 'Project',
        fr: 'Projet',
    },

    // Evaluation protocol
    'docs.protocol.overline': {
        en: 'Docs  •  Get started',
        fr: 'Docs  •  Pour commencer',
    },
    'docs.protocol.title': {
        en: 'Evaluation protocol',
        fr: "Protocole d'évaluation",
    },
    'docs.protocol.lead': {
        en: 'Run your model locally. Restore Test clips for listening and use the separate Evaluation split to compute metrics.',
        fr: "Exécutez votre modèle en local. Restaurez les extraits Test pour l'écoute et utilisez la partition Evaluation, distincte, pour calculer les métriques.",
    },
    'docs.protocol.prepare.title': {
        en: 'Prepare a synthetic submission',
        fr: 'Préparer une soumission synthétique',
    },
    'docs.protocol.prepare.install': {
        en: 'Install the scorer into the Python environment you use for inference. This command requires Python 3.11 or later and Git.',
        fr: "Installez l'outil de calcul des scores dans l'environnement Python que vous utilisez pour l'inférence. Cette commande nécessite Python 3.11 ou une version plus récente, et Git.",
    },
    'docs.protocol.prepare.template': {
        en: 'Use the audio restoration template to run your model and prepare the files. Download the Test and Evaluation data for your track from Datasets.',
        fr: 'Utilisez le modèle de projet de restauration audio pour exécuter votre modèle et préparer les fichiers. Téléchargez les données Test et Evaluation de votre piste depuis Jeux de données.',
    },
    'docs.protocol.prepare.restoredFile': {
        en: 'One restored WAV per Test ID. Used for listening comparisons.',
        fr: "Un fichier WAV restauré par identifiant Test. Sert aux comparaisons d'écoute.",
    },
    'docs.protocol.prepare.metricsFile': {
        en: 'SI-SDR and log-mel results computed locally from the paired Evaluation clips.',
        fr: 'Résultats SI-SDR et log-mel calculés en local à partir des extraits Evaluation appariés.',
    },
    'docs.protocol.prepare.exports': {
        en: 'For Synthetic Simple, produce one export per class and add the results to one card for the model version and track. Select one pair, several pairs, or the folder containing their exports. The uploader detects the classes and matches the files by run ID before checking each Test ZIP checksum.',
        fr: "Pour Synthetic Simple, produisez un export par classe et ajoutez les résultats à une seule fiche pour la version du modèle et la piste. Sélectionnez une paire, plusieurs paires, ou le dossier qui contient leurs exports. L'outil d'envoi détecte les classes et associe les fichiers par identifiant d'exécution, puis contrôle la somme de contrôle de chaque ZIP Test.",
    },
    'docs.protocol.prepare.pilotTitle': {
        en: 'Pilot reports stay private',
        fr: 'Les rapports pilotes restent privés',
    },
    'docs.protocol.prepare.pilotText': {
        en: 'Pilot reports with partial Evaluation coverage can stay private. Each public class result needs the full Evaluation split. The Overall comparison requires 19 complete, comparable class results.',
        fr: 'Les rapports pilotes qui couvrent une partie de la partition Evaluation peuvent rester privés. Chaque résultat de classe public nécessite la partition Evaluation complète. La comparaison Overall demande 19 résultats de classe complets et comparables.',
    },
    'docs.protocol.prepare.validate': {
        en: 'To check an existing pair of files from your own inference pipeline:',
        fr: "Pour contrôler une paire de fichiers existante, issue de votre propre chaîne d'inférence :",
    },
    'docs.protocol.api.title': {
        en: 'API and CLI',
        fr: 'API et CLI',
    },
    'docs.protocol.api.intro': {
        en: 'A scoped API key can create private model cards, upload restored audio, and check validation and metrics from your local workflow.',
        fr: "Une clé API à portée limitée peut créer des fiches de modèle privées, envoyer de l'audio restauré, et contrôler la validation et les métriques depuis votre flux de travail local.",
    },
    'docs.protocol.api.manualTitle': {
        en: 'Human-controlled actions',
        fr: 'Actions réservées à une personne',
    },
    'docs.protocol.api.manualText': {
        en: 'Publishing a result and creating or closing a listening study stay manual, in the Studio. A key cannot do them. Keys should be scoped, revocable and stored securely. The commands above are illustrative: the API and CLI are not implemented in this preview.',
        fr: "La publication d'un résultat, ainsi que la création ou la clôture d'une étude d'écoute, restent manuelles, dans le Studio. Une clé ne peut pas les faire. Les clés doivent avoir une portée limitée, être révocables et être conservées en lieu sûr. Les commandes ci-dessus sont des exemples : l'API et la CLI ne sont pas implémentées dans cet aperçu.",
    },
    'docs.protocol.api.manageKeys': {
        en: 'Manage API keys in your account',
        fr: 'Gérer les clés API dans votre compte',
    },
    'docs.protocol.source.title': {
        en: 'Scorer source and protocol',
        fr: 'Code source des scores et protocole',
    },
    'docs.protocol.source.text': {
        en: 'The OpenRestor source repository holds the scorer and validation code. The local evaluation protocol describes the result format and scorer commands. Live Real has a separate provisional unpaired protocol.',
        fr: "Le dépôt source d'OpenRestor contient le code de calcul des scores et de validation. Le protocole d'évaluation locale décrit le format des résultats et les commandes de calcul des scores. Live Real a son propre protocole non apparié, provisoire.",
    },
    'docs.protocol.source.github': {
        en: 'OpenRestor on GitHub',
        fr: 'OpenRestor sur GitHub',
    },
    'docs.protocol.source.template': {
        en: 'Restoration template',
        fr: 'Modèle de projet de restauration',
    },
    'docs.protocol.source.protocol': {
        en: 'Local evaluation protocol',
        fr: "Protocole d'évaluation locale",
    },

    // About
    'docs.about.overline': {
        en: 'Docs  •  Project',
        fr: 'Docs  •  Projet',
    },
    'docs.about.title': {
        en: 'An open benchmark for music restoration',
        fr: 'Un benchmark ouvert pour la restauration musicale',
    },
    'docs.about.lead': {
        en: 'OpenRestor compares music restoration models by ear. Researchers run their models on shared datasets, and listeners hear the results blind and pick the better one. Those picks rank the models.',
        fr: "OpenRestor compare les modèles de restauration musicale à l'oreille. Les chercheurs exécutent leurs modèles sur des jeux de données communs, et les auditeurs écoutent les résultats à l'aveugle et choisissent le meilleur. Ces choix classent les modèles.",
    },
    'docs.about.what.title': {
        en: 'What you can do here',
        fr: 'Ce que vous pouvez faire ici',
    },
    'docs.about.what.arena': {
        en: 'Listen to two restorations of the same recording, without names, and vote. No account needed.',
        fr: 'Écoutez deux restaurations du même enregistrement, sans les noms, et votez. Aucun compte nécessaire.',
    },
    'docs.about.what.leaderboard': {
        en: 'The published models, ranked by those blind votes, with their metrics.',
        fr: "Les modèles publiés, classés par ces votes à l'aveugle, avec leurs métriques.",
    },
    'docs.about.what.datasets': {
        en: 'Download audio and manifests for your track.',
        fr: "Téléchargez l'audio et les manifestes de votre piste.",
    },
    'docs.about.what.studio': {
        en: 'With an account: upload your results to a private model card, hear them next to the others, share a blind link, publish when ready.',
        fr: "Avec un compte : envoyez vos résultats sur une fiche de modèle privée, écoutez-les à côté des autres, partagez un lien à l'aveugle, publiez quand vous êtes prêt.",
    },
    'docs.about.who.title': {
        en: 'Who makes it',
        fr: 'Qui le réalise',
    },
    'docs.about.who.text': {
        en: 'OpenRestor is a research project of the VITA laboratory at EPFL (École polytechnique fédérale de Lausanne), Switzerland.',
        fr: "OpenRestor est un projet de recherche du laboratoire VITA de l'EPFL (École polytechnique fédérale de Lausanne), en Suisse.",
    },
    'docs.about.who.laboratory': {
        en: 'Laboratory',
        fr: 'Laboratoire',
    },
    'docs.about.who.laboratoryText': {
        en: 'VITA, EPFL, Lausanne',
        fr: 'VITA, EPFL, Lausanne',
    },
    'docs.about.who.team': {
        en: 'Team',
        fr: 'Équipe',
    },
    'docs.about.who.teamPlaceholder': {
        en: 'names to be added',
        fr: 'noms à ajouter',
    },
    'docs.about.who.thanks': {
        en: 'Acknowledgements',
        fr: 'Remerciements',
    },
    'docs.about.who.thanksText': {
        en: 'Thanks to ENAC IT for their support.',
        fr: 'Merci à ENAC IT pour son soutien.',
    },
    'docs.about.funds.title': {
        en: 'Who funds it',
        fr: 'Qui le finance',
    },
    'docs.about.funds.fundedBy': {
        en: 'Funded by',
        fr: 'Financé par',
    },
    'docs.about.funds.placeholder': {
        en: 'funder and grant number to be confirmed',
        fr: 'bailleur de fonds et numéro de subvention à confirmer',
    },
    'docs.about.funds.text': {
        en: 'OpenRestor has no advertising and does not sell data. Publishing a result is free.',
        fr: "OpenRestor n'a pas de publicité et ne vend pas de données. La publication d'un résultat est gratuite.",
    },
    'docs.about.data.title': {
        en: 'Data and licences',
        fr: 'Données et licences',
    },
    'docs.about.data.sources': {
        en: 'The synthetic datasets are built from music in the Free Music Archive (FMA). Live Real uses live recordings from the Internet Archive. The licence of every recording is listed with each dataset.',
        fr: "Les jeux de données synthétiques sont construits à partir de musique de la Free Music Archive (FMA). Live Real utilise des enregistrements de concerts de l'Internet Archive. La licence de chaque enregistrement est indiquée avec chaque jeu de données.",
    },
    'docs.about.data.publish': {
        en: 'To publish a result, the model’s code must be public. Links to weights and a paper are optional. For synthetic tracks, compute metrics locally on Evaluation.',
        fr: 'Pour publier un résultat, le code du modèle doit être public. Les liens vers les poids et vers un article sont facultatifs. Pour les pistes synthétiques, calculez les métriques en local sur Evaluation.',
    },
    'docs.about.contact.title': {
        en: 'Contact and citation',
        fr: 'Contact et citation',
    },
    'docs.about.contact.placeholder': {
        en: 'address to be added',
        fr: 'adresse à ajouter',
    },
    'docs.about.contact.citeText': {
        en: 'Paper to be announced. Until then, cite the website.',
        fr: "Article à venir. D'ici là, citez le site web.",
    },
    'docs.about.preview.title': {
        en: 'This is a design preview',
        fr: 'Ceci est un aperçu du design',
    },
    'docs.about.preview.text': {
        en: 'The audio and metrics are real: FFmpeg stand-ins on CC BY excerpts. Model names, ratings, votes and reviewers are fictional. Nothing you type is sent anywhere.',
        fr: "L'audio et les métriques sont réels : des substituts produits avec FFmpeg sur des extraits CC BY. Les noms de modèles, les notes, les votes et les relecteurs sont fictifs. Rien de ce que vous saisissez n'est envoyé.",
    },

    // Privacy notice
    'docs.privacy.overline': {
        en: 'Privacy notice  •  draft 0.1',
        fr: 'Avis de confidentialité  •  brouillon 0.1',
    },
    'docs.privacy.title': {
        en: 'What OpenRestor keeps about you, and why',
        fr: 'Ce que OpenRestor conserve à votre sujet, et pourquoi',
    },
    'docs.privacy.lead': {
        en: 'This draft describes the planned service. It still has to be reviewed by EPFL’s data protection team before launch.',
        fr: "Ce brouillon décrit le service prévu. L'équipe de protection des données de l'EPFL doit encore le relire avant le lancement.",
    },
    'docs.privacy.principle.listening.title': {
        en: 'Listening needs no account',
        fr: "L'écoute ne demande pas de compte",
    },
    'docs.privacy.principle.listening.text': {
        en: 'Votes in the Arena are kept with a random session number, not your name.',
        fr: "Les votes dans l'Arena sont conservés avec un numéro de session aléatoire, pas avec votre nom.",
    },
    'docs.privacy.principle.private.title': {
        en: 'Your results stay private',
        fr: 'Vos résultats restent privés',
    },
    'docs.privacy.principle.private.text': {
        en: 'Until you share a link or publish. Only you see a private model card.',
        fr: "Jusqu'à ce que vous partagiez un lien ou que vous publiiez. Vous seul voyez une fiche de modèle privée.",
    },
    'docs.privacy.principle.tracking.title': {
        en: 'No tracking',
        fr: 'Pas de suivi',
    },
    'docs.privacy.principle.tracking.text': {
        en: 'No advertising, no analytics cookies, no sale of data.',
        fr: "Pas de publicité, pas de cookies d'analyse, pas de vente de données.",
    },
    'docs.privacy.responsible.title': {
        en: 'Who is responsible',
        fr: 'Qui est responsable',
    },
    'docs.privacy.responsible.text': {
        en: 'EPFL (École polytechnique fédérale de Lausanne), through the VITA laboratory, CH-1015 Lausanne, Switzerland.',
        fr: "L'EPFL (École polytechnique fédérale de Lausanne), par le laboratoire VITA, CH-1015 Lausanne, Suisse.",
    },
    'docs.privacy.responsible.contact': {
        en: 'Privacy contact',
        fr: 'Contact confidentialité',
    },
    'docs.privacy.responsible.contactPlaceholder': {
        en: 'address to be added',
        fr: 'adresse à ajouter',
    },
    'docs.privacy.keep.title': {
        en: 'What we keep and why',
        fr: 'Ce que nous conservons et pourquoi',
    },
    'docs.privacy.keep.account': {
        en: 'Account',
        fr: 'Compte',
    },
    'docs.privacy.keep.accountText': {
        en: 'Name, email, affiliation (optional) and your password, stored only as a hash. To sign you in and to show your name on what you publish.',
        fr: "Nom, e-mail, affiliation (facultative) et votre mot de passe, conservé uniquement sous forme d'empreinte. Pour vous connecter et pour afficher votre nom sur ce que vous publiez.",
    },
    'docs.privacy.keep.cards': {
        en: 'Model cards and uploads',
        fr: 'Fiches de modèle et envois',
    },
    'docs.privacy.keep.cardsText': {
        en: 'Restored audio, metrics, model names and the links you add. To show your results to you, to the people you share them with, and on the leaderboard once you publish.',
        fr: 'Audio restauré, métriques, noms de modèles et les liens que vous ajoutez. Pour montrer vos résultats à vous, aux personnes avec qui vous les partagez, et dans le classement une fois que vous publiez.',
    },
    'docs.privacy.keep.votes': {
        en: 'Listening votes',
        fr: "Votes d'écoute",
    },
    'docs.privacy.keep.votesText': {
        en: 'Your choice, the clip, how long you listened, and a random session number. To rank the models and to detect automated voting. Linked to your account only if you are signed in while voting.',
        fr: "Votre choix, l'extrait, votre durée d'écoute, et un numéro de session aléatoire. Pour classer les modèles et pour détecter les votes automatisés. Reliés à votre compte uniquement si vous êtes connecté au moment du vote.",
    },
    'docs.privacy.keep.links': {
        en: 'Shared links',
        fr: 'Liens partagés',
    },
    'docs.privacy.keep.linksText': {
        en: 'Who created a link, for which result, and when it expires. So you can see and revoke them.',
        fr: 'Qui a créé un lien, pour quel résultat, et quand il expire. Pour que vous puissiez les voir et les révoquer.',
    },
    'docs.privacy.keep.logs': {
        en: 'Technical logs',
        fr: 'Journaux techniques',
    },
    'docs.privacy.keep.logsText': {
        en: 'IP address, browser and time of each request. To keep the service secure.',
        fr: 'Adresse IP, navigateur et heure de chaque requête. Pour garder le service sûr.',
    },
    'docs.privacy.see.title': {
        en: 'Who can see it',
        fr: 'Qui peut le voir',
    },
    'docs.privacy.see.private': {
        en: 'Private model cards: only you.',
        fr: 'Fiches de modèle privées : vous seul.',
    },
    'docs.privacy.see.shared': {
        en: 'Shared: the people who have the link, until it expires or you revoke it. For paper reviewers, your name and model name are replaced by a submission ID.',
        fr: "Partagé : les personnes qui ont le lien, jusqu'à son expiration ou sa révocation. Pour les relecteurs d'articles, votre nom et le nom du modèle sont remplacés par un identifiant de soumission.",
    },
    'docs.privacy.see.published': {
        en: 'Published: everyone. Your name, model name, metrics, code link and listening score.',
        fr: "Publié : tout le monde. Votre nom, le nom du modèle, les métriques, le lien vers le code et le score d'écoute.",
    },
    'docs.privacy.see.votes': {
        en: 'Votes are only shown as totals. Nobody sees what one listener chose.',
        fr: "Les votes ne sont affichés que sous forme de totaux. Personne ne voit ce qu'un auditeur a choisi.",
    },
    'docs.privacy.long.title': {
        en: 'How long we keep it',
        fr: 'Combien de temps nous le conservons',
    },
    'docs.privacy.long.text': {
        en: 'Your account and model cards, until you delete them. Anonymised votes, as long as the benchmark runs, because the ranking depends on them.',
        fr: "Votre compte et vos fiches de modèle, jusqu'à ce que vous les supprimiez. Les votes anonymisés, tant que le benchmark fonctionne, car le classement en dépend.",
    },
    'docs.privacy.long.logsPlaceholder': {
        en: 'period to be set',
        fr: 'durée à définir',
    },
    'docs.privacy.long.stored': {
        en: 'Where it is stored',
        fr: 'Lieu de stockage',
    },
    'docs.privacy.long.storedPlaceholder': {
        en: 'hosting location to be confirmed',
        fr: "lieu d'hébergement à confirmer",
    },
    'docs.privacy.cookies.title': {
        en: 'Cookies',
        fr: 'Cookies',
    },
    'docs.privacy.cookies.text': {
        en: 'One session cookie keeps you signed in. There are no advertising or analytics cookies, so there is nothing to accept.',
        fr: "Un cookie de session vous garde connecté. Il n'y a pas de cookies publicitaires ni de cookies d'analyse, il n'y a donc rien à accepter.",
    },
    'docs.privacy.rights.title': {
        en: 'Your rights',
        fr: 'Vos droits',
    },
    'docs.privacy.rights.text': {
        en: 'You can see, correct, download and delete your data from your account: download it with “Download my data”, remove results with “Unpublish” or “Delete experiment data”, and remove everything with “Delete account”. Swiss data protection law (FADP) applies, and the GDPR where it covers you.',
        fr: "Vous pouvez consulter, corriger, télécharger et supprimer vos données depuis votre compte : téléchargez-les avec « Télécharger mes données », retirez des résultats avec « Dépublier » ou « Supprimer les données d'expérience », et supprimez tout avec « Supprimer le compte ». La loi suisse sur la protection des données (LPD) s'applique, ainsi que le RGPD lorsqu'il vous couvre.",
    },
    'docs.privacy.rights.settings': {
        en: 'Open data and account settings',
        fr: 'Ouvrir les réglages des données et du compte',
    },
} satisfies Messages;
