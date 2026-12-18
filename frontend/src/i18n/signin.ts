import type { Messages } from './types';

// The sign-in page: the panel that presents the private studio, and the form in its two
// modes (create an account, sign in). One entry per key, English and French side by side.
export const signinMessages = {
    'signin.pitch.overline': {
        en: 'Private studio',
        fr: 'Studio privé',
    },
    'signin.pitch.title': {
        en: 'Your results stay yours until you publish.',
        fr: 'Vos résultats restent les vôtres tant que vous ne publiez pas.',
    },
    'signin.pitch.step1': {
        en: 'Run your model and compute the metrics on your own machine.',
        fr: 'Exécutez votre modèle et calculez les métriques sur votre propre machine.',
    },
    'signin.pitch.step2': {
        en: 'Upload the restored Test set and the exported metrics to a private model card.',
        fr: "Envoyez l'ensemble Test restauré et les métriques exportées sur une fiche de modèle privée.",
    },
    'signin.pitch.step3': {
        en: 'Hear it next to the others, and send a blind link to colleagues or reviewers.',
        fr: "Écoutez-le à côté des autres, et envoyez un lien à l'aveugle à des collègues ou à des relecteurs.",
    },
    'signin.pitch.step4': {
        en: 'Publish a version to the leaderboard when it is ready.',
        fr: 'Publiez une version dans le classement quand elle est prête.',
    },

    'signin.create.title': {
        en: 'Create your account',
        fr: 'Créez votre compte',
    },
    'signin.create.subtitle': {
        en: 'Listening never needs one. An account gives you a private studio for your models.',
        fr: "L'écoute n'en demande jamais. Un compte vous donne un studio privé pour vos modèles.",
    },
    'signin.create.password': {
        en: 'Password, at least 8 characters',
        fr: 'Mot de passe, au moins 8 caractères',
    },
    'signin.create.submit': {
        en: 'Create account',
        fr: 'Créer un compte',
    },
    'signin.create.switchQuestion': {
        en: 'Already registered?',
        fr: 'Déjà inscrit ?',
    },
    'signin.create.switchAction': {
        en: 'Sign in',
        fr: 'Se connecter',
    },

    'signin.signin.title': {
        en: 'Sign in to your studio',
        fr: 'Connectez-vous à votre studio',
    },
    'signin.signin.subtitle': {
        en: 'Listening never needs an account. Sign in to open your private studio.',
        fr: "L'écoute ne demande jamais de compte. Connectez-vous pour ouvrir votre studio privé.",
    },
    'signin.signin.password': {
        en: 'Password',
        fr: 'Mot de passe',
    },
    'signin.signin.submit': {
        en: 'Sign in',
        fr: 'Se connecter',
    },
    'signin.signin.switchQuestion': {
        en: 'No account yet?',
        fr: 'Pas encore de compte ?',
    },
    'signin.signin.switchAction': {
        en: 'Create account',
        fr: 'Créer un compte',
    },

    'signin.field.name': {
        en: 'Name',
        fr: 'Nom',
    },
    'signin.field.affiliation': {
        en: 'Affiliation (optional)',
        fr: 'Affiliation (facultative)',
    },
    'signin.field.affiliationHint': {
        en: 'Lab or university',
        fr: 'Laboratoire ou université',
    },
    'signin.field.email': {
        en: 'Email',
        fr: 'E-mail',
    },

    // {notice} is the link to the privacy notice, with the text of 'signin.consent.notice'
    'signin.consent.text': {
        en: 'I have read the {notice}. I understand that publishing a result needs a link to public code, and that metrics come from my exported evaluation file.',
        fr: "J'ai lu l'{notice}. Je comprends que la publication d'un résultat demande un lien vers du code public, et que les métriques proviennent de mon fichier d'évaluation exporté.",
    },
    'signin.consent.notice': {
        en: 'privacy notice',
        fr: 'avis de confidentialité',
    },

    'signin.or': {
        en: 'or',
        fr: 'ou',
    },
    'signin.demo': {
        en: 'Try it with a demo account',
        fr: 'Essayer avec un compte de démonstration',
    },
    'signin.forgot': {
        en: 'Forgot your password?',
        fr: 'Mot de passe oublié ?',
    },
} satisfies Messages;
