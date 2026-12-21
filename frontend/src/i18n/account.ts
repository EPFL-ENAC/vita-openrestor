import type { Messages } from './types';

// The account page: profile, listening profile, shared links, API keys, data and account.
// One entry per key, English and French side by side.
export const accountMessages = {
    'account.title': {
        en: 'Account',
        fr: 'Compte',
    },
    'account.subtitle': {
        en: 'Manage your profile, access and workspace data.',
        fr: 'Gérez votre profil, vos accès et les données de votre espace de travail.',
    },
    'account.nav.label': {
        en: 'Sections of the account page',
        fr: 'Sections de la page du compte',
    },
    'account.nav.title': {
        en: 'Account',
        fr: 'Compte',
    },
    'account.signOut': {
        en: 'Sign out',
        fr: 'Se déconnecter',
    },
    'account.revoke': {
        en: 'Revoke',
        fr: 'Révoquer',
    },
    'account.loading': {
        en: 'Loading…',
        fr: 'Chargement…',
    },
    'account.error': {
        en: 'The account data did not load.',
        fr: "Les données du compte n'ont pas pu être chargées.",
    },
    'account.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },

    // Profile and access
    'account.profile.title': {
        en: 'Profile and access',
        fr: 'Profil et accès',
    },
    'account.profile.name': {
        en: 'Name',
        fr: 'Nom',
    },
    'account.profile.affiliation': {
        en: 'Affiliation (optional)',
        fr: 'Affiliation (facultative)',
    },
    'account.profile.email': {
        en: 'Email',
        fr: 'E-mail',
    },
    'account.profile.save': {
        en: 'Save profile',
        fr: 'Enregistrer le profil',
    },
    'account.profile.password': {
        en: 'Change password',
        fr: 'Changer le mot de passe',
    },
    'account.profile.keys': {
        en: 'Manage API keys',
        fr: 'Gérer les clés API',
    },

    // Listening profile
    'account.listening.title': {
        en: 'Listening profile',
        fr: "Profil d'écoute",
    },
    'account.listening.subtitle': {
        en: 'Every confirmed public rating earns 10 points, ties included. Levels measure participation and have no effect on the weight of a vote.',
        fr: "Chaque évaluation publique confirmée rapporte 10 points, égalités comprises. Les niveaux mesurent la participation et n'ont aucun effet sur le poids d'un vote.",
    },
    'account.listening.level': {
        en: 'Level',
        fr: 'Niveau',
    },
    'account.listening.points': {
        en: '{points} pts',
        fr: '{points} pts',
    },
    'account.listening.next': {
        en: '{level} at {points} pts',
        fr: '{level} à {points} pts',
    },
    'account.listening.progress': {
        en: 'Progress to the next level',
        fr: 'Progression vers le niveau suivant',
    },
    'account.listening.openArena': {
        en: 'Open Arena',
        fr: "Ouvrir l'Arena",
    },
    'account.listening.levelPoints': {
        en: '{points} pts',
        fr: '{points} pts',
    },
    'account.listening.levelDetail': {
        en: '{points} pts  •  {ratings} ratings',
        fr: '{points} pts  •  {ratings} évaluations',
    },
    'account.listening.ratings': {
        en: '{n} rating | {n} ratings',
        fr: '{n} évaluation | {n} évaluations',
    },
    'account.listening.badge': {
        en: '{badge}  •  {ratings}',
        fr: '{badge}  •  {ratings}',
    },
    'account.listening.toBadge': {
        en: '{n} more rating to {badge} | {n} more ratings to {badge}',
        fr: 'Encore {n} évaluation pour {badge} | Encore {n} évaluations pour {badge}',
    },
    'account.level.listener': {
        en: 'Listener',
        fr: 'Auditeur',
    },
    'account.level.regular': {
        en: 'Regular',
        fr: 'Habitué',
    },
    'account.level.specialist': {
        en: 'Specialist',
        fr: 'Spécialiste',
    },
    'account.level.expert': {
        en: 'Expert',
        fr: 'Expert',
    },
    'account.badge.bronze': {
        en: 'Bronze',
        fr: 'Bronze',
    },
    'account.badge.silver': {
        en: 'Silver',
        fr: 'Argent',
    },
    'account.badge.gold': {
        en: 'Gold',
        fr: 'Or',
    },

    // Shared links
    'account.links.title': {
        en: 'Shared links',
        fr: 'Liens partagés',
    },
    'account.links.subtitle': {
        en: 'Links that grant access to private results and studies. Revoking one stops it working.',
        fr: 'Les liens qui donnent accès à des résultats privés et à des études. Un lien révoqué cesse de fonctionner.',
    },
    'account.links.empty': {
        en: 'No shared links.',
        fr: 'Aucun lien partagé.',
    },
    'account.links.copy': {
        en: 'Copy link',
        fr: 'Copier le lien',
    },
    'account.links.kind.named.title': {
        en: '{name}',
        fr: '{name}',
    },
    'account.links.kind.named.description': {
        en: 'Result link: audio and metrics, read-only',
        fr: 'Lien de résultat : audio et métriques, en lecture seule',
    },
    'account.links.kind.named.badge': {
        en: 'Named',
        fr: 'Nominatif',
    },
    'account.links.kind.anonymized.title': {
        en: '{name}, anonymous',
        fr: '{name}, anonyme',
    },
    'account.links.kind.anonymized.description': {
        en: 'Result link for reviewers: name, version, team and provenance hidden',
        fr: 'Lien de résultat pour les relecteurs : nom, version, équipe et provenance masqués',
    },
    'account.links.kind.anonymized.badge': {
        en: 'Anonymized',
        fr: 'Anonymisé',
    },
    'account.links.kind.study.title': {
        en: '{name}',
        fr: '{name}',
    },
    'account.links.kind.study.description': {
        en: 'Blind study link',
        fr: "Lien d'étude à l'aveugle",
    },
    'account.links.kind.study.badge': {
        en: 'Study',
        fr: 'Étude',
    },

    // API keys
    'account.keys.title': {
        en: 'API keys',
        fr: 'Clés API',
    },
    'account.keys.subtitle': {
        en: 'A scoped key can create private model cards, upload restored audio, and check validation and metrics. Publishing and listening studies stay manual: a key cannot do them.',
        fr: "Une clé à portée limitée peut créer des fiches de modèle privées, envoyer de l'audio restauré, et contrôler la validation et les métriques. La publication et les études d'écoute restent manuelles : une clé ne peut pas les faire.",
    },
    'account.keys.empty': {
        en: 'No API keys yet.',
        fr: 'Aucune clé API pour le moment.',
    },
    'account.keys.description': {
        en: 'Cards and uploads  •  {created}',
        fr: 'Fiches et envois  •  {created}',
    },
    'account.keys.createdToday': {
        en: 'created today',
        fr: "créée aujourd'hui",
    },
    'account.keys.createdOn': {
        en: 'created {date}',
        fr: 'créée le {date}',
    },
    'account.keys.generate': {
        en: 'Generate API key',
        fr: 'Générer une clé API',
    },
    'account.keys.guide': {
        en: 'Read the CLI guide',
        fr: 'Lire le guide de la CLI',
    },

    // Data and account
    'account.data.title': {
        en: 'Data and account',
        fr: 'Données et compte',
    },
    'account.data.subtitle': {
        en: 'Retention and backup handling will be defined in the final policy.',
        fr: 'La conservation et la gestion des sauvegardes seront définies dans la politique finale.',
    },
    'account.data.download.title': {
        en: 'Download my data',
        fr: 'Télécharger mes données',
    },
    'account.data.download.description': {
        en: 'Profile, model cards, uploaded files, your votes and shared links.',
        fr: 'Profil, fiches de modèle, fichiers envoyés, vos votes et vos liens partagés.',
    },
    'account.data.download.action': {
        en: 'Download',
        fr: 'Télécharger',
    },
    'account.data.unpublish.title': {
        en: 'Unpublish a model',
        fr: 'Dépublier un modèle',
    },
    'account.data.unpublish.description': {
        en: 'It leaves the leaderboard and goes back to private. Its votes are kept.',
        fr: 'Il quitte le Leaderboard et redevient privé. Ses votes sont conservés.',
    },
    'account.data.unpublish.action': {
        en: 'Unpublish',
        fr: 'Dépublier',
    },
    'account.data.unpublish.done': {
        en: '{name} is private again.',
        fr: '{name} est de nouveau privé.',
    },
    'account.data.deleteData.title': {
        en: 'Delete experiment data',
        fr: "Supprimer les données d'expérience",
    },
    'account.data.deleteData.description': {
        en: 'Removes your model cards, audio and metrics. Your account stays.',
        fr: 'Supprime vos fiches de modèle, votre audio et vos métriques. Votre compte reste.',
    },
    'account.data.deleteData.action': {
        en: 'Delete data',
        fr: 'Supprimer les données',
    },
    'account.data.deleteAccount.title': {
        en: 'Delete account',
        fr: 'Supprimer le compte',
    },
    'account.data.deleteAccount.description': {
        en: 'Removes everything, including your listening progress on this device.',
        fr: "Supprime tout, y compris votre progression d'écoute sur cet appareil.",
    },
    'account.data.deleteAccount.action': {
        en: 'Delete account',
        fr: 'Supprimer le compte',
    },
} satisfies Messages;
