import type { Messages } from './types';

// The Studio pages (Models, Listening studies, API keys) and their dialogs. The texts of the
// Studio navigation bar are in common.ts ('studio.nav.*').
export const studioMessages = {
    // Shared by the three pages
    'studio.loading': {
        en: 'Loading your Studio…',
        fr: 'Chargement de votre Studio…',
    },
    'studio.error': {
        en: 'The Studio did not load.',
        fr: "Le Studio ne s'est pas chargé.",
    },
    'studio.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },
    'studio.cancel': {
        en: 'Cancel',
        fr: 'Annuler',
    },
    'studio.fraction': {
        en: '{done} / {total}',
        fr: '{done} / {total}',
    },
    'studio.votes': {
        en: '{n} vote | {n} votes',
        fr: '{n} vote | {n} votes',
    },

    // Models page
    'studio.models.title': {
        en: 'Your models',
        fr: 'Vos modèles',
    },
    'studio.models.intro': {
        en: 'Everything here is private until you publish. Share a read-only result link, or run a blind listening study to get a separate preference score.',
        fr: "Tout ici reste privé jusqu'à la publication. Partagez un lien de résultat en lecture seule, ou lancez une étude d'écoute à l'aveugle pour obtenir un score de préférence séparé.",
    },
    'studio.models.new': {
        en: 'New model card',
        fr: 'Nouvelle fiche de modèle',
    },
    'studio.models.stat.versions': {
        en: 'Model versions',
        fr: 'Versions de modèles',
    },
    'studio.models.stat.versionsNote': {
        en: '{published} published, {private} private',
        fr: '{published} publiées, {private} privées',
    },
    'studio.models.stat.complete': {
        en: 'Complete results',
        fr: 'Résultats complets',
    },
    'studio.models.stat.completeNote': {
        en: 'audio and metrics in',
        fr: 'audio et métriques reçus',
    },
    'studio.models.stat.votes': {
        en: 'Listener votes',
        fr: "Votes d'auditeurs",
    },
    'studio.models.stat.votesNote': {
        en: '{public} public, {studies} in studies',
        fr: '{public} publics, {studies} dans des études',
    },
    'studio.models.stat.best': {
        en: 'Best preference',
        fr: 'Meilleure préférence',
    },
    'studio.models.stat.bestNote': {
        en: '{model}, rank #{rank}',
        fr: '{model}, rang n° {rank}',
    },
    'studio.models.stat.bestNone': {
        en: 'no rated version yet',
        fr: 'aucune version notée',
    },
    'studio.models.stat.none': {
        en: 'None',
        fr: 'Aucune',
    },
    'studio.models.filter.label': {
        en: 'Show',
        fr: 'Afficher',
    },
    'studio.models.filter.all': {
        en: 'All',
        fr: 'Toutes',
    },
    'studio.models.filter.private': {
        en: 'Private',
        fr: 'Privées',
    },
    'studio.models.filter.published': {
        en: 'Published',
        fr: 'Publiées',
    },
    'studio.models.search': {
        en: 'Search your models',
        fr: 'Rechercher dans vos modèles',
    },
    'studio.models.count': {
        en: '{n} model version | {n} model versions',
        fr: '{n} version de modèle | {n} versions de modèles',
    },
    'studio.models.empty': {
        en: 'No model card yet. Create your first one.',
        fr: 'Aucune fiche de modèle. Créez la première.',
    },
    'studio.models.noMatch': {
        en: 'No model version matches this filter.',
        fr: 'Aucune version de modèle ne correspond à ce filtre.',
    },

    // Model card in the list
    'studio.card.updated': {
        en: 'updated {date}',
        fr: 'mis à jour le {date}',
    },
    'studio.card.updatedToday': {
        en: 'updated today',
        fr: "mis à jour aujourd'hui",
    },
    'studio.card.private': {
        en: 'Private',
        fr: 'Privé',
    },
    'studio.card.published': {
        en: 'Published',
        fr: 'Publié',
    },
    'studio.card.about.shared': {
        en: 'Anyone with the result link can open its card.',
        fr: 'Toute personne qui a le lien de résultat peut ouvrir sa fiche.',
    },
    'studio.card.about.published': {
        en: 'On the public leaderboard. Anyone can hear it and vote.',
        fr: "Dans le classement public. Tout le monde peut l'écouter et voter.",
    },
    'studio.card.about.private': {
        en: 'Results are in. Only you can see this card.',
        fr: 'Les résultats sont là. Vous seul voyez cette fiche.',
    },
    'studio.card.about.empty': {
        en: 'No results yet. Only you can see this card.',
        fr: 'Pas encore de résultats. Vous seul voyez cette fiche.',
    },
    'studio.card.classes': {
        en: 'Complete classes',
        fr: 'Classes complètes',
    },
    'studio.card.outputs': {
        en: 'Test outputs',
        fr: 'Sorties de test',
    },
    'studio.card.metrics': {
        en: 'Metrics',
        fr: 'Métriques',
    },
    'studio.card.metricsComputed': {
        en: 'Computed',
        fr: 'Calculées',
    },
    'studio.card.metricsPending': {
        en: 'Pending',
        fr: 'En attente',
    },
    'studio.card.studyVotes': {
        en: 'Study votes',
        fr: "Votes d'études",
    },
    'studio.card.noStudyVotes': {
        en: 'None yet',
        fr: 'Aucun',
    },
    'studio.card.activeStudies': {
        en: '{n} active study | {n} active studies',
        fr: '{n} étude active | {n} études actives',
    },
    'studio.card.rating': {
        en: 'Rating',
        fr: 'Note',
    },
    'studio.card.notRated': {
        en: 'Not rated',
        fr: 'Non noté',
    },
    'studio.card.play': {
        en: 'Play the preview clip of {model}',
        fr: "Lire l'extrait d'aperçu de {model}",
    },
    'studio.card.pausePreview': {
        en: 'Pause the preview clip of {model}',
        fr: "Mettre en pause l'extrait d'aperçu de {model}",
    },
    'studio.card.note.ready': {
        en: 'Ready to publish. Needs a public code link.',
        fr: 'Prêt à publier. Il faut un lien vers du code public.',
    },
    'studio.card.note.incomplete': {
        en: 'Add the results of the other classes to publish.',
        fr: 'Ajoutez les résultats des autres classes pour publier.',
    },
    'studio.card.note.rank': {
        en: 'Rank #{rank} on {view}.',
        fr: 'Rang n° {rank} sur {view}.',
    },
    'studio.card.note.unranked': {
        en: 'Published. The rank appears after the first votes.',
        fr: 'Publié. Le rang apparaît après les premiers votes.',
    },
    'studio.card.note.upload': {
        en: 'Upload restored_test.zip and evaluation_metrics.json from the same export.',
        fr: 'Envoyez restored_test.zip et evaluation_metrics.json du même export.',
    },

    // The four steps of a model card
    'studio.pipeline.label': {
        en: 'Progress of this version',
        fr: 'Avancement de cette version',
    },
    'studio.pipeline.audio': {
        en: 'Audio uploaded',
        fr: 'Audio envoyé',
    },
    'studio.pipeline.metrics': {
        en: 'Metrics in',
        fr: 'Métriques reçues',
    },
    'studio.pipeline.shared': {
        en: 'Shared',
        fr: 'Partagé',
    },
    'studio.pipeline.published': {
        en: 'Published',
        fr: 'Publié',
    },
    'studio.pipeline.done': {
        en: 'done',
        fr: 'fait',
    },
    'studio.pipeline.todo': {
        en: 'not done',
        fr: 'à faire',
    },

    // Buttons of a model card
    'studio.action.open': {
        en: 'Open',
        fr: 'Ouvrir',
    },
    'studio.action.share': {
        en: 'Share result',
        fr: 'Partager le résultat',
    },
    'studio.action.createStudy': {
        en: 'Create listening study',
        fr: "Créer une étude d'écoute",
    },
    'studio.action.updateResults': {
        en: 'Update results',
        fr: 'Mettre à jour les résultats',
    },
    'studio.action.addResults': {
        en: 'Add or update results',
        fr: 'Ajouter ou mettre à jour des résultats',
    },
    'studio.action.uploadResults': {
        en: 'Upload results',
        fr: 'Envoyer des résultats',
    },
    'studio.action.downloadFiles': {
        en: 'Download files',
        fr: 'Télécharger les fichiers',
    },
    'studio.action.newVersion': {
        en: 'New version',
        fr: 'Nouvelle version',
    },
    'studio.action.cardDetails': {
        en: 'Card details',
        fr: 'Détails de la fiche',
    },
    'studio.action.getDataset': {
        en: 'Get the dataset',
        fr: 'Obtenir le jeu de données',
    },
    'studio.action.publish': {
        en: 'Publish',
        fr: 'Publier',
    },
    'studio.action.unpublish': {
        en: 'Unpublish',
        fr: 'Dépublier',
    },
    'studio.action.delete': {
        en: 'Delete',
        fr: 'Supprimer',
    },

    // Dialog "Create a model card"
    'studio.createCard.title': {
        en: 'Create a model card',
        fr: 'Créer une fiche de modèle',
    },
    'studio.createCard.subtitle': {
        en: 'Choose the submission files to create a private model card.',
        fr: 'Choisissez les fichiers de soumission pour créer une fiche de modèle privée.',
    },
    'studio.createCard.name': {
        en: 'Model name',
        fr: 'Nom du modèle',
    },
    'studio.createCard.version': {
        en: 'Version',
        fr: 'Version',
    },
    'studio.createCard.drop.title': {
        en: 'Drop restored_test.zip and evaluation_metrics.json',
        fr: 'Déposez restored_test.zip et evaluation_metrics.json',
    },
    'studio.createCard.drop.hint': {
        en: 'One pair per class, several pairs, or the folder containing the exports',
        fr: 'Une paire par classe, plusieurs paires, ou le dossier qui contient les exports',
    },
    'studio.createCard.file.audio': {
        en: '{count} WAV files',
        fr: '{count} fichiers WAV',
    },
    'studio.createCard.file.metrics': {
        en: '{split} split',
        fr: 'Partition {split}',
    },
    'studio.createCard.file.run': {
        en: 'run {id}',
        fr: 'exécution {id}',
    },
    'studio.createCard.file.remove': {
        en: 'Remove {file}',
        fr: 'Retirer {file}',
    },
    'studio.createCard.preflight': {
        en: 'Preflight checks',
        fr: 'Vérifications préalables',
    },
    'studio.createCard.check.track': {
        en: 'Track detected: {track}, class {degradation}',
        fr: 'Piste détectée : {track}, classe {degradation}',
    },
    'studio.createCard.check.fingerprint': {
        en: 'Run ID and model fingerprint match across both files',
        fr: "L'identifiant d'exécution et l'empreinte du modèle concordent dans les deux fichiers",
    },
    'studio.createCard.check.coverage': {
        en: 'Coverage: {done} / {total} released Test IDs, full Evaluation split',
        fr: 'Couverture : {done} / {total} identifiants Test publiés, partition Evaluation complète',
    },
    'studio.createCard.check.checksum': {
        en: 'Checking the ZIP SHA-256 in your browser',
        fr: 'Vérification du SHA-256 du ZIP dans votre navigateur',
    },
    'studio.createCard.missing': {
        en: 'Give the model a name and add both files to create the card.',
        fr: 'Donnez un nom au modèle et ajoutez les deux fichiers pour créer la fiche.',
    },
    'studio.createCard.submit': {
        en: 'Create private card',
        fr: 'Créer la fiche privée',
    },

    // Dialog "Publish"
    'studio.publish.title': {
        en: 'Publish {model}',
        fr: 'Publier {model}',
    },
    'studio.publish.subtitle': {
        en: 'Complete results join the public leaderboard.',
        fr: 'Les résultats complets rejoignent le classement public.',
    },
    'studio.publish.complete': {
        en: 'Complete results',
        fr: 'Résultats complets',
    },
    'studio.publish.classes': {
        en: '{done} / {total} classes',
        fr: '{done} / {total} classes',
    },
    'studio.publish.outputs': {
        en: '{done} / {total} outputs',
        fr: '{done} / {total} sorties',
    },
    'studio.publish.code': {
        en: 'Public code (required)',
        fr: 'Code public (obligatoire)',
    },
    'studio.publish.weights': {
        en: 'Model weights (optional)',
        fr: 'Poids du modèle (facultatif)',
    },
    'studio.publish.paper': {
        en: 'Paper (optional)',
        fr: 'Article (facultatif)',
    },
    'studio.publish.codeRequired': {
        en: 'Publishing needs a link to public code that starts with https://.',
        fr: 'La publication demande un lien vers du code public qui commence par https://.',
    },
    'studio.publish.note': {
        en: 'Your rating stays provisional until enough distinct listeners have compared it. You can unpublish at any time.',
        fr: "Votre note reste provisoire tant que trop peu d'auditeurs distincts l'ont comparé. Vous pouvez dépublier à tout moment.",
    },
    'studio.publish.cancel': {
        en: 'Not yet',
        fr: 'Pas encore',
    },
    'studio.publish.submit': {
        en: 'Publish this version',
        fr: 'Publier cette version',
    },

    // Dialog "Delete"
    'studio.delete.title': {
        en: 'Delete {model}?',
        fr: 'Supprimer {model} ?',
    },
    'studio.delete.text': {
        en: 'This removes the model card, its restored audio and its metrics. Shared links to it stop working. It cannot be undone.',
        fr: 'Cela supprime la fiche du modèle, son audio restauré et ses métriques. Les liens partagés vers elle cessent de fonctionner. Cette action est définitive.',
    },

    // Dialog "Create a listening study"
    'studio.studyDialog.title': {
        en: 'Create a listening study',
        fr: "Créer une étude d'écoute",
    },
    'studio.studyDialog.subtitle': {
        en: 'Invite listeners to choose between anonymous A and B versions.',
        fr: 'Invitez des auditeurs à choisir entre des versions anonymes A et B.',
    },
    'studio.studyDialog.name': {
        en: 'Study name',
        fr: "Nom de l'étude",
    },
    'studio.studyDialog.defaultName': {
        en: '{model} listening study',
        fr: "Étude d'écoute {model}",
    },
    'studio.studyDialog.model': {
        en: 'Model version',
        fr: 'Version du modèle',
    },
    'studio.studyDialog.opponent': {
        en: 'Compare with',
        fr: 'Comparer avec',
    },
    'studio.studyDialog.input.title': {
        en: 'Play the degraded input',
        fr: "Lire l'entrée dégradée",
    },
    'studio.studyDialog.input.text': {
        en: 'Listeners can also hear the damaged recording.',
        fr: "Les auditeurs peuvent aussi écouter l'enregistrement abîmé.",
    },
    'studio.studyDialog.tie.title': {
        en: 'Allow a tie',
        fr: "Autoriser l'égalité",
    },
    'studio.studyDialog.tie.text': {
        en: 'Off: every answer is a forced choice.',
        fr: 'Désactivé : chaque réponse est un choix forcé.',
    },
    'studio.studyDialog.listen.title': {
        en: 'Short listen before voting',
        fr: 'Courte écoute avant le vote',
    },
    'studio.studyDialog.listen.text': {
        en: 'At least 1 s each for A and B. Off: vote at any time.',
        fr: 'Au moins 1 s pour A et pour B. Désactivé : vote à tout moment.',
    },
    'studio.studyDialog.note': {
        en: 'The preference score appears once every clip has a choice. Ties count as half a choice for each model. Results stay in this study.',
        fr: 'Le score de préférence apparaît quand chaque extrait a un choix. Une égalité compte pour un demi-choix par modèle. Les résultats restent dans cette étude.',
    },
    'studio.studyDialog.noModel': {
        en: 'Upload the results of a model version first: a study needs restored audio.',
        fr: "Envoyez d'abord les résultats d'une version de modèle : une étude a besoin d'audio restauré.",
    },
    'studio.studyDialog.submit': {
        en: 'Create study',
        fr: "Créer l'étude",
    },

    // Dialog "Study created", also opened by "Share study"
    'studio.studyLink.createdTitle': {
        en: 'Study created',
        fr: 'Étude créée',
    },
    'studio.studyLink.shareTitle': {
        en: 'Share study',
        fr: "Partager l'étude",
    },
    'studio.studyLink.text': {
        en: 'Send this link to your listeners. They open it in the Arena and choose between your model and {opponent}, shown as anonymous A and B. No account needed.',
        fr: "Envoyez ce lien à vos auditeurs. Ils l'ouvrent dans l'Arena et choisissent entre votre modèle et {opponent}, présentés comme A et B anonymes. Aucun compte n'est nécessaire.",
    },
    'studio.studyLink.label': {
        en: 'Study link',
        fr: "Lien de l'étude",
    },
    'studio.studyLink.copy': {
        en: 'Copy',
        fr: 'Copier',
    },
    'studio.studyLink.copied': {
        en: 'Copied',
        fr: 'Copié',
    },
    'studio.studyLink.note': {
        en: 'Votes and the preference score appear under Listening studies. You can close the study at any time.',
        fr: "Les votes et le score de préférence apparaissent sous Études d'écoute. Vous pouvez fermer l'étude à tout moment.",
    },
    'studio.studyLink.open': {
        en: 'Open as a listener',
        fr: "Ouvrir en tant qu'auditeur",
    },
    'studio.studyLink.done': {
        en: 'Done',
        fr: 'Terminé',
    },

    // Listening studies page
    'studio.studies.title': {
        en: 'Listening studies',
        fr: "Études d'écoute",
    },
    'studio.studies.intro': {
        en: 'Share a blind A/B comparison. Follow the choices here and see the study’s preference score when enough choices are in.',
        fr: "Partagez une comparaison A/B à l'aveugle. Suivez les choix ici et voyez le score de préférence de l'étude quand il y a assez de choix.",
    },
    'studio.studies.create': {
        en: 'Create study',
        fr: 'Créer une étude',
    },
    'studio.studies.empty': {
        en: 'No listening study yet. Create one to compare your model with another one, blind.',
        fr: "Aucune étude d'écoute. Créez-en une pour comparer votre modèle à un autre, à l'aveugle.",
    },
    'studio.studies.status.active': {
        en: 'Active',
        fr: 'Active',
    },
    'studio.studies.status.closed': {
        en: 'Closed',
        fr: 'Fermée',
    },
    'studio.studies.created': {
        en: 'Created {date}',
        fr: 'Créée le {date}',
    },
    'studio.studies.createdToday': {
        en: 'Created today',
        fr: "Créée aujourd'hui",
    },
    'studio.studies.input.on': {
        en: 'degraded input',
        fr: 'entrée dégradée',
    },
    'studio.studies.input.off': {
        en: 'A and B only',
        fr: 'A et B seulement',
    },
    'studio.studies.tie.on': {
        en: 'tie allowed',
        fr: 'égalité autorisée',
    },
    'studio.studies.tie.off': {
        en: 'forced choice',
        fr: 'choix forcé',
    },
    'studio.studies.openListener': {
        en: 'Open as a listener',
        fr: "Ouvrir en tant qu'auditeur",
    },
    'studio.studies.share': {
        en: 'Share study',
        fr: "Partager l'étude",
    },
    'studio.studies.close': {
        en: 'Close study',
        fr: "Fermer l'étude",
    },
    'studio.studies.remove': {
        en: 'Remove',
        fr: 'Retirer',
    },
    'studio.studies.comparison': {
        en: 'Comparison',
        fr: 'Comparaison',
    },
    'studio.studies.vs': {
        en: 'vs',
        fr: 'contre',
    },
    'studio.studies.anonymous': {
        en: 'Shown to listeners as anonymous A and B, order shuffled',
        fr: 'Présentés aux auditeurs comme A et B anonymes, ordre mélangé',
    },
    'studio.studies.responses': {
        en: 'Responses',
        fr: 'Réponses',
    },
    'studio.studies.listeners': {
        en: '{n} listener | {n} listeners',
        fr: '{n} auditeur | {n} auditeurs',
    },
    'studio.studies.score': {
        en: 'Study preference score',
        fr: "Score de préférence de l'étude",
    },
    'studio.studies.percent': {
        en: '{value}%',
        fr: '{value} %',
    },
    'studio.studies.scoreActive': {
        en: 'of preference points go to {model}',
        fr: 'des points de préférence vont à {model}',
    },
    'studio.studies.scoreClosed': {
        en: 'of preference points went to {model}',
        fr: 'des points de préférence sont allés à {model}',
    },
    'studio.studies.pending': {
        en: 'Pending',
        fr: 'En attente',
    },
    'studio.studies.pendingNote': {
        en: '{done} of {needed} choices needed for a score',
        fr: '{done} choix sur les {needed} nécessaires pour un score',
    },
    'studio.studies.help.title': {
        en: 'How a study runs',
        fr: 'Déroulement d’une étude',
    },
    'studio.studies.help.step1': {
        en: 'Create the study: choose your model version and the model it is compared with.',
        fr: "Créez l'étude : choisissez votre version de modèle et le modèle auquel elle est comparée.",
    },
    'studio.studies.help.step2': {
        en: 'Send the study link to your listeners. They need no account.',
        fr: "Envoyez le lien de l'étude à vos auditeurs. Ils n'ont pas besoin de compte.",
    },
    'studio.studies.help.step3': {
        en: 'They open the link in the Arena and pick between anonymous A and B.',
        fr: "Ils ouvrent le lien dans l'Arena et choisissent entre A et B anonymes.",
    },
    'studio.studies.help.step4': {
        en: 'Their votes and the preference score show up on this page.',
        fr: 'Leurs votes et le score de préférence apparaissent sur cette page.',
    },
    'studio.studies.help.scores.title': {
        en: 'How study scores work',
        fr: 'Calcul du score d’une étude',
    },
    'studio.studies.help.scores.text': {
        en: 'The score is the share of preference points won by your model, with half a point each for a tie. It appears once every clip has at least one choice.',
        fr: 'Le score est la part des points de préférence gagnés par votre modèle, avec un demi-point chacun pour une égalité. Il apparaît quand chaque extrait a au moins un choix.',
    },
    'studio.studies.help.separate.title': {
        en: 'Separate from the leaderboard',
        fr: 'Séparé du classement',
    },
    'studio.studies.help.separate.text': {
        en: 'Study votes never change public ratings. Only votes in the public Arena do.',
        fr: "Les votes d'étude ne changent jamais les notes publiques. Seuls les votes de l'Arena publique le font.",
    },
    'studio.studies.help.links.title': {
        en: 'Links you can revoke',
        fr: 'Des liens révocables',
    },
    'studio.studies.help.links.text': {
        en: 'Every study link is listed under Account, Shared links. Closing a study stops it accepting votes.',
        fr: "Chaque lien d'étude figure sous Compte, Liens partagés. Fermer une étude arrête la réception des votes.",
    },
    'studio.studies.help.manage': {
        en: 'Manage shared links',
        fr: 'Gérer les liens partagés',
    },

    // API keys page
    'studio.keys.title': {
        en: 'API keys',
        fr: 'Clés API',
    },
    'studio.keys.intro': {
        en: 'Let your own scripts create private model cards and upload results, without opening the Studio.',
        fr: 'Laissez vos scripts créer des fiches de modèle privées et envoyer des résultats, sans ouvrir le Studio.',
    },
    'studio.keys.generate': {
        en: 'Generate API key',
        fr: 'Générer une clé API',
    },
    'studio.keys.yours': {
        en: 'Your keys',
        fr: 'Vos clés',
    },
    'studio.keys.active': {
        en: '{n} active',
        fr: '{n} active | {n} actives',
    },
    'studio.keys.scope': {
        en: 'Cards and uploads',
        fr: 'Fiches et envois',
    },
    'studio.keys.created': {
        en: 'Created {date}',
        fr: 'Créée le {date}',
    },
    'studio.keys.createdToday': {
        en: 'Created today',
        fr: "Créée aujourd'hui",
    },
    'studio.keys.notUsed': {
        en: 'Not used yet',
        fr: 'Pas encore utilisée',
    },
    'studio.keys.lastUsed': {
        en: 'Last used {date}',
        fr: 'Dernière utilisation le {date}',
    },
    'studio.keys.lastUsedToday': {
        en: 'Last used today',
        fr: "Dernière utilisation aujourd'hui",
    },
    'studio.keys.revoke': {
        en: 'Revoke',
        fr: 'Révoquer',
    },
    'studio.keys.revokeKey': {
        en: 'Revoke {key}',
        fr: 'Révoquer {key}',
    },
    'studio.keys.empty': {
        en: 'No active key. Generate one for your scripts.',
        fr: 'Aucune clé active. Générez-en une pour vos scripts.',
    },
    'studio.keys.note': {
        en: 'The key itself is shown once, right after you generate it. Preview only: no real key is created or stored.',
        fr: "La clé elle-même s'affiche une seule fois, juste après sa génération. Aperçu seulement : aucune clé réelle n'est créée ni conservée.",
    },
    'studio.keys.use.title': {
        en: 'Use a key from your terminal',
        fr: 'Utiliser une clé depuis votre terminal',
    },
    'studio.keys.use.text': {
        en: 'Check your restored audio locally, then upload it to a private model card.',
        fr: 'Vérifiez votre audio restauré en local, puis envoyez-le vers une fiche de modèle privée.',
    },
    'studio.keys.use.note': {
        en: 'Illustrative commands only. The API and command-line tool are not implemented in this preview.',
        fr: "Commandes données à titre d'exemple. L'API et l'outil en ligne de commande ne sont pas implémentés dans cet aperçu.",
    },
    'studio.keys.help.title': {
        en: 'What a key can do',
        fr: 'Ce que peut faire une clé',
    },
    'studio.keys.help.text': {
        en: 'Create private model cards, upload restored audio, and check validation and metrics, all from your own machine.',
        fr: "Créer des fiches de modèle privées, envoyer de l'audio restauré, et vérifier la validation et les métriques, le tout depuis votre machine.",
    },
    'studio.keys.help.manual.title': {
        en: 'What stays manual',
        fr: 'Ce qui reste manuel',
    },
    'studio.keys.help.manual.text': {
        en: 'Publishing a result and creating or closing a listening study are done by a person, here in the Studio. A key cannot do them.',
        fr: "Publier un résultat, et créer ou fermer une étude d'écoute, sont faits par une personne, ici dans le Studio. Une clé ne peut pas le faire.",
    },
    'studio.keys.help.safe.title': {
        en: 'Keep keys safe',
        fr: 'Gardez vos clés en sécurité',
    },
    'studio.keys.help.safe.text': {
        en: 'Every key is limited to cards and uploads, and you can revoke it at any time. Store it like a password.',
        fr: 'Chaque clé est limitée aux fiches et aux envois, et vous pouvez la révoquer à tout moment. Conservez-la comme un mot de passe.',
    },
    'studio.keys.help.prepare': {
        en: 'Prepare a submission',
        fr: 'Préparer une soumission',
    },
} satisfies Messages;
