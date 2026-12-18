import type { Messages } from './types';

// App shell, shared by every page: navigation, footer, player, theme, dialogs. One entry per
// key, English and French side by side. Product names (OpenRestor, Arena, Studio) and the
// names of datasets, tracks and models are not translated.
export const commonMessages = {
    appTitle: {
        en: 'OpenRestor',
        fr: 'OpenRestor',
    },

    'nav.primary': {
        en: 'Primary navigation',
        fr: 'Navigation principale',
    },
    'nav.arena': {
        en: 'Arena',
        fr: 'Arena',
    },
    'nav.leaderboard': {
        en: 'Leaderboard',
        fr: 'Classement',
    },
    'nav.datasets': {
        en: 'Datasets',
        fr: 'Jeux de données',
    },
    'nav.docs': {
        en: 'Docs',
        fr: 'Docs',
    },
    'nav.studio': {
        en: 'Studio',
        fr: 'Studio',
    },
    'nav.search': {
        en: 'Search models and teams',
        fr: 'Rechercher des modèles et des équipes',
    },
    'nav.points': {
        en: '{points} pts',
        fr: '{points} pts',
    },
    'nav.listenerLevel': {
        en: 'Your listening progress',
        fr: "Votre progression d'écoute",
    },
    'nav.account': {
        en: 'Account',
        fr: 'Compte',
    },
    'nav.menu': {
        en: 'Menu',
        fr: 'Menu',
    },

    'auth.signIn': {
        en: 'Sign in',
        fr: 'Se connecter',
    },
    'auth.createAccount': {
        en: 'Create account',
        fr: 'Créer un compte',
    },

    'theme.toDark': {
        en: 'Switch to the dark theme',
        fr: 'Passer au thème sombre',
    },
    'theme.toLight': {
        en: 'Switch to the light theme',
        fr: 'Passer au thème clair',
    },

    'footer.tagline': {
        en: 'An open benchmark for music restoration, ranked by blind listening.',
        fr: "Un benchmark ouvert pour la restauration musicale, classé par écoute à l'aveugle.",
    },
    'footer.byline': {
        en: 'A research project of the VITA laboratory, EPFL, Lausanne.',
        fr: 'Un projet de recherche du laboratoire VITA, EPFL, Lausanne.',
    },
    'footer.benchmark': {
        en: 'Benchmark',
        fr: 'Benchmark',
    },
    'footer.project': {
        en: 'Project',
        fr: 'Projet',
    },
    'footer.contact': {
        en: 'Contact',
        fr: 'Contact',
    },
    'footer.copyright': {
        en: '© 2026 VITA, EPFL',
        fr: '© 2026 VITA, EPFL',
    },
    'footer.datasetsVersion': {
        en: 'Datasets version 1.0',
        fr: 'Jeux de données version 1.0',
    },
    'footer.preview': {
        en: 'Design preview. Model names, ratings and votes are fictional.',
        fr: 'Aperçu du design. Les noms de modèles, les notes et les votes sont fictifs.',
    },

    // Pages of the documentation, named in the footer and in the docs navigation
    'docs.nav.protocol': {
        en: 'Evaluation protocol',
        fr: "Protocole d'évaluation",
    },
    'docs.nav.submission': {
        en: 'Prepare a submission',
        fr: 'Préparer une soumission',
    },
    'docs.nav.apiCli': {
        en: 'API and CLI',
        fr: 'API et CLI',
    },
    'docs.nav.apiKeys': {
        en: 'API keys',
        fr: 'Clés API',
    },
    'docs.nav.about': {
        en: 'About',
        fr: 'À propos',
    },
    'docs.nav.privacy': {
        en: 'Privacy notice',
        fr: 'Avis de confidentialité',
    },
    'docs.nav.cite': {
        en: 'How to cite',
        fr: 'Comment citer',
    },

    // Second navigation bar of the Studio
    'studio.nav.label': {
        en: 'Studio navigation',
        fr: 'Navigation du Studio',
    },
    'studio.nav.models': {
        en: 'Models',
        fr: 'Modèles',
    },
    'studio.nav.leaderboard': {
        en: 'My leaderboard',
        fr: 'Mon classement',
    },
    'studio.nav.studies': {
        en: 'Listening studies',
        fr: "Études d'écoute",
    },
    'studio.nav.apiKeys': {
        en: 'API keys',
        fr: 'Clés API',
    },
    'studio.nav.private': {
        en: 'Private studio',
        fr: 'Studio privé',
    },
    'studio.nav.owner': {
        en: '{name}, {affiliation}',
        fr: '{name}, {affiliation}',
    },

    'player.region': {
        en: 'Audio player',
        fr: 'Lecteur audio',
    },
    'player.play': {
        en: 'Play',
        fr: 'Lire',
    },
    'player.pause': {
        en: 'Pause',
        fr: 'Pause',
    },
    'player.previous': {
        en: 'Previous clip',
        fr: 'Extrait précédent',
    },
    'player.next': {
        en: 'Next clip',
        fr: 'Extrait suivant',
    },
    'player.seek': {
        en: 'Position in the clip',
        fr: "Position dans l'extrait",
    },
    'player.position': {
        en: '{current} of {total}',
        fr: '{current} sur {total}',
    },
    'player.repeat': {
        en: 'Repeat the clip',
        fr: "Répéter l'extrait",
    },
    'player.mute': {
        en: 'Mute',
        fr: 'Couper le son',
    },
    'player.unmute': {
        en: 'Unmute',
        fr: 'Rétablir le son',
    },

    // Letters on the source tags, and names of the versions of a clip
    'source.tag.a': {
        en: 'A',
        fr: 'A',
    },
    'source.tag.b': {
        en: 'B',
        fr: 'B',
    },
    'source.tag.input': {
        en: 'IN',
        fr: 'IN',
    },
    'source.name.input': {
        en: 'Input',
        fr: 'Entrée',
    },
    'source.name.restored': {
        en: 'Restored',
        fr: 'Restauré',
    },
    'source.name.clean': {
        en: 'Clean',
        fr: 'Propre',
    },
    'source.name.degraded': {
        en: 'Degraded',
        fr: 'Dégradé',
    },
    'source.name.a': {
        en: 'A',
        fr: 'A',
    },
    'source.name.b': {
        en: 'B',
        fr: 'B',
    },

    'datasetPicker.label': {
        en: 'Dataset',
        fr: 'Jeu de données',
    },

    'copy.action': {
        en: 'Copy',
        fr: 'Copier',
    },
    'copy.done': {
        en: 'Copied',
        fr: 'Copié',
    },

    // Shown when an action has no effect in the design preview (uploads, downloads, accounts)
    'preview.notAvailable': {
        en: 'This action is not available in the design preview.',
        fr: "Cette action n'est pas disponible dans l'aperçu du design.",
    },

    'dialog.close': {
        en: 'Close',
        fr: 'Fermer',
    },

    'notFound.code': {
        en: 'Error 404',
        fr: 'Erreur 404',
    },
    'notFound.title': {
        en: 'Nothing here',
        fr: "Il n'y a rien ici",
    },
    'notFound.message': {
        en: 'This page does not exist, or it moved.',
        fr: "Cette page n'existe pas, ou elle a été déplacée.",
    },
    'notFound.home': {
        en: 'Go to the home page',
        fr: "Aller à la page d'accueil",
    },
} satisfies Messages;
