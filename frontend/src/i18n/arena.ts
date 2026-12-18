import type { Messages } from './types';

// The Arena: the blind comparison, the reveal, the listener view of a listening study and
// their two dialogs. One entry per key, English and French side by side. A text with a
// bullet keeps two spaces on each side of it, as in the design.
export const arenaMessages = {
    'arena.eyebrow.arena': {
        en: 'Arena',
        fr: 'Arena',
    },
    'arena.eyebrow.round': {
        en: 'Arena  •  Round {n}',
        fr: 'Arena  •  Manche {n}',
    },
    'arena.eyebrow.confirmed': {
        en: 'Arena  •  Round {n} confirmed',
        fr: 'Arena  •  Manche {n} confirmée',
    },
    'arena.eyebrow.study': {
        en: 'Listening study  •  Comparison {n} of {total}',
        fr: "Étude d'écoute  •  Comparaison {n} sur {total}",
    },
    'arena.title.vote': {
        en: 'Blind comparison',
        fr: "Comparaison à l'aveugle",
    },
    'arena.title.reveal': {
        en: 'Here is what you heard',
        fr: 'Voici ce que vous avez entendu',
    },
    'arena.loudness': {
        en: 'Loudness matched',
        fr: 'Volume égalisé',
    },
    'arena.setup.open': {
        en: 'Setup',
        fr: 'Réglages',
    },

    'arena.credit.line': {
        en: '{artist}  •  {licence}',
        fr: '{artist}  •  {licence}',
    },
    'arena.credit.repeats': {
        en: '{seconds} s clip, repeats automatically',
        fr: 'Extrait de {seconds} s, répété automatiquement',
    },
    'arena.credit.review': {
        en: 'Review: switch freely between Input, A and B',
        fr: "Revue : passez librement de l'entrée à A et à B",
    },

    'arena.stage.label': {
        en: 'Versions to compare',
        fr: 'Versions à comparer',
    },
    'arena.stage.blindNote': {
        en: 'While voting is blind, every version shows the same illustrative waveform, so the picture cannot give the answer away.',
        fr: "Tant que le vote est à l'aveugle, chaque version montre la même forme d'onde illustrative : l'image ne peut pas trahir la réponse.",
    },
    'arena.stage.revealNote': {
        en: 'Names revealed. Waveforms now show each version’s measured peaks. Demo audio is an FFmpeg stand-in.',
        fr: "Noms révélés. Les formes d'onde montrent maintenant les crêtes mesurées de chaque version. L'audio de démonstration est un substitut FFmpeg.",
    },

    'arena.lane.input': {
        en: 'Input',
        fr: 'Entrée',
    },
    'arena.lane.a': {
        en: 'Restoration A',
        fr: 'Restauration A',
    },
    'arena.lane.b': {
        en: 'Restoration B',
        fr: 'Restauration B',
    },
    'arena.lane.inputHint': {
        en: 'Degraded recording, optional',
        fr: 'Enregistrement dégradé, facultatif',
    },
    'arena.lane.inputReveal': {
        en: 'Degraded recording',
        fr: 'Enregistrement dégradé',
    },
    'arena.lane.playing': {
        en: 'Playing  •  heard {time}',
        fr: 'En lecture  •  écouté {time}',
    },
    'arena.lane.heard': {
        en: 'Heard {time}',
        fr: 'Écouté {time}',
    },
    'arena.lane.notHeard': {
        en: 'Not heard yet',
        fr: 'Pas encore écouté',
    },
    'arena.lane.yourPick': {
        en: '{team}  •  your pick',
        fr: '{team}  •  votre choix',
    },

    'arena.reveal.better': {
        en: '{metric}  •  better',
        fr: '{metric}  •  meilleur',
    },
    'arena.reveal.withUnit': {
        en: '{value} {unit}',
        fr: '{value} {unit}',
    },
    'arena.reveal.rating': {
        en: 'Rating',
        fr: 'Note',
    },

    'arena.transport.time': {
        en: '{current} / {total}',
        fr: '{current} / {total}',
    },
    'arena.transport.switch': {
        en: 'Switch track',
        fr: 'Changer de piste',
    },
    'arena.transport.playPause': {
        en: 'Play / pause',
        fr: 'Lecture / pause',
    },
    'arena.keys.space': {
        en: 'Space',
        fr: 'Espace',
    },
    'arena.keys.enter': {
        en: 'Enter',
        fr: 'Entrée',
    },

    'arena.ballot.question': {
        en: 'Which sounds better?',
        fr: 'Lequel sonne le mieux ?',
    },
    'arena.ballot.heard': {
        en: '{lane} heard',
        fr: '{lane} écouté',
    },
    'arena.ballot.notHeard': {
        en: '{lane} not heard yet',
        fr: '{lane} pas encore écouté',
    },
    'arena.ballot.a': {
        en: 'A is better',
        fr: 'A est meilleur',
    },
    'arena.ballot.b': {
        en: 'B is better',
        fr: 'B est meilleur',
    },
    'arena.ballot.tie': {
        en: 'Tie',
        fr: 'Égalité',
    },
    'arena.ballot.confirm': {
        en: 'Confirm',
        fr: 'Confirmer',
    },
    'arena.ballot.confirmA': {
        en: 'Confirm A',
        fr: 'Confirmer A',
    },
    'arena.ballot.confirmB': {
        en: 'Confirm B',
        fr: 'Confirmer B',
    },
    'arena.ballot.confirmTie': {
        en: 'Confirm tie',
        fr: "Confirmer l'égalité",
    },

    'arena.result.eyebrow': {
        en: 'Round {n}  •  +{points} pts',
        fr: 'Manche {n}  •  +{points} pts',
    },
    'arena.result.pickedA': {
        en: 'You picked A, {model}.',
        fr: 'Vous avez choisi A, {model}.',
    },
    'arena.result.pickedB': {
        en: 'You picked B, {model}.',
        fr: 'Vous avez choisi B, {model}.',
    },
    'arena.result.tie': {
        en: 'You called a tie.',
        fr: 'Vous avez déclaré une égalité.',
    },
    'arena.result.back': {
        en: 'Back to results',
        fr: 'Retour aux résultats',
    },
    'arena.result.next': {
        en: 'Next pair',
        fr: 'Paire suivante',
    },
    'arena.result.shareA': {
        en: '{model} {share}%',
        fr: '{model} {share} %',
    },
    'arena.result.shareB': {
        en: '{share}% {model}',
        fr: '{share} % {model}',
    },
    'arena.result.splitCaption': {
        en: 'How listeners split on this pair (illustrative)',
        fr: 'Répartition des auditeurs sur cette paire (illustrative)',
    },

    'arena.rail.session': {
        en: 'This session',
        fr: 'Cette session',
    },
    'arena.rail.points': {
        en: '+{points} pts',
        fr: '+{points} pts',
    },
    'arena.rail.ratings': {
        en: '{n} rating so far | {n} ratings so far',
        fr: "{n} évaluation jusqu'ici | {n} évaluations jusqu'ici",
    },
    'arena.rail.levelPoints': {
        en: '{points} / {next} pts',
        fr: '{points} / {next} pts',
    },
    'arena.rail.levelProgress': {
        en: 'Progress to the next level',
        fr: 'Progression vers le niveau suivant',
    },
    'arena.rail.toNext': {
        en: '{n} more ratings to reach {level}. Levels never change the weight of a vote.',
        fr: "Encore {n} évaluations pour atteindre {level}. Les niveaux ne changent jamais le poids d'un vote.",
    },
    'arena.rail.badge': {
        en: '{tier}  •  {dataset}',
        fr: '{tier}  •  {dataset}',
    },
    'arena.rail.rules': {
        en: 'Every confirmed rating earns 10 points, ties included. Regular at 250 pts, Specialist at 1,000, Expert at 2,500. Bronze, Silver and Gold badges at 15, 50 and 125 ratings per dataset.',
        fr: 'Chaque évaluation confirmée rapporte 10 points, égalités comprises. Régulier à 250 pts, Spécialiste à 1 000, Expert à 2 500. Badges Bronze, Argent et Or à 15, 50 et 125 évaluations par jeu de données.',
    },
    'arena.rail.completed': {
        en: 'Completed rounds',
        fr: 'Manches terminées',
    },
    'arena.rail.noRound': {
        en: 'No round confirmed yet.',
        fr: 'Aucune manche confirmée pour le moment.',
    },
    'arena.rail.picked': {
        en: 'You picked',
        fr: 'Vous avez choisi',
    },
    'arena.rail.tie': {
        en: 'You called a tie',
        fr: 'Vous avez déclaré une égalité',
    },
    'arena.rail.listeners': {
        en: 'Listeners {a} / {b}',
        fr: 'Auditeurs {a} / {b}',
    },
    'arena.rail.openRound': {
        en: 'Round {n}, {clip}',
        fr: 'Manche {n}, {clip}',
    },
    'arena.rail.results': {
        en: 'See results',
        fr: 'Voir les résultats',
    },
    'arena.rail.note': {
        en: 'Names, real waveforms, metrics and listener splits appear only for comparisons you have confirmed. If a clip fails to play you can ask for another pair without voting.',
        fr: "Les noms, les vraies formes d'onde, les métriques et la répartition des auditeurs n'apparaissent que pour les comparaisons que vous avez confirmées. Si un extrait ne se lit pas, vous pouvez demander une autre paire sans voter.",
    },

    'arena.level.listener': {
        en: 'Listener',
        fr: 'Auditeur',
    },
    'arena.level.regular': {
        en: 'Regular',
        fr: 'Régulier',
    },
    'arena.level.specialist': {
        en: 'Specialist',
        fr: 'Spécialiste',
    },
    'arena.level.expert': {
        en: 'Expert',
        fr: 'Expert',
    },
    'arena.tier.bronze': {
        en: 'Bronze',
        fr: 'Bronze',
    },
    'arena.tier.silver': {
        en: 'Silver',
        fr: 'Argent',
    },
    'arena.tier.gold': {
        en: 'Gold',
        fr: 'Or',
    },

    'arena.study.banner.title': {
        en: 'You were invited to a listening study',
        fr: "Vous êtes invité à une étude d'écoute",
    },
    'arena.study.banner.text': {
        en: 'Your choices count only in this study. They never change the public leaderboard.',
        fr: 'Vos choix ne comptent que dans cette étude. Ils ne changent jamais le classement public.',
    },
    'arena.study.banner.noAccount': {
        en: 'No account needed',
        fr: 'Aucun compte nécessaire',
    },
    'arena.study.rail.title': {
        en: 'This study',
        fr: 'Cette étude',
    },
    'arena.study.rail.done': {
        en: '{done} of {total}',
        fr: '{done} sur {total}',
    },
    'arena.study.rail.doneLabel': {
        en: 'comparisons done',
        fr: 'comparaisons faites',
    },
    'arena.study.rail.progress': {
        en: 'Progress',
        fr: 'Progression',
    },
    'arena.study.rail.fraction': {
        en: '{done} / {total}',
        fr: '{done} / {total}',
    },
    'arena.study.remaining.0': {
        en: 'Every comparison has an answer.',
        fr: 'Chaque comparaison a une réponse.',
    },
    'arena.study.remaining.1': {
        en: 'One more comparison to go. The whole study takes about two minutes.',
        fr: "Encore une comparaison. L'étude entière prend environ deux minutes.",
    },
    'arena.study.remaining.2': {
        en: 'Two more comparisons to go. The whole study takes about two minutes.',
        fr: "Encore deux comparaisons. L'étude entière prend environ deux minutes.",
    },
    'arena.study.remaining.many': {
        en: '{n} more comparisons to go.',
        fr: 'Encore {n} comparaisons.',
    },
    'arena.study.rail.choices': {
        en: 'Your choices so far',
        fr: "Vos choix jusqu'ici",
    },
    'arena.study.rail.none': {
        en: 'No choice yet.',
        fr: 'Aucun choix pour le moment.',
    },
    'arena.study.rail.note': {
        en: 'Model names stay hidden for the whole study. When you finish, your choices are added to the study score that its owner sees.',
        fr: "Les noms des modèles restent cachés pendant toute l'étude. Quand vous terminez, vos choix s'ajoutent au score de l'étude que voit son propriétaire.",
    },

    'arena.setupDialog.title': {
        en: 'Comparison setup',
        fr: 'Réglages de la comparaison',
    },
    'arena.setupDialog.subtitle': {
        en: 'What listeners can hear, and how they can answer.',
        fr: 'Ce que les auditeurs peuvent entendre, et comment ils peuvent répondre.',
    },
    'arena.setupDialog.playInput.title': {
        en: 'Play the degraded input',
        fr: "Lire l'entrée dégradée",
    },
    'arena.setupDialog.playInput.text': {
        en: 'Listeners can also hear the damaged recording.',
        fr: "Les auditeurs peuvent aussi entendre l'enregistrement abîmé.",
    },
    'arena.setupDialog.allowTie.title': {
        en: 'Allow a tie',
        fr: "Autoriser l'égalité",
    },
    'arena.setupDialog.allowTie.text': {
        en: 'Off: every answer is a forced choice.',
        fr: 'Désactivé : chaque réponse est un choix forcé.',
    },
    'arena.setupDialog.shortListen.title': {
        en: 'Short listen before voting',
        fr: 'Courte écoute avant le vote',
    },
    'arena.setupDialog.shortListen.text': {
        en: 'At least 1 s each for A and B. Off: vote at any time.',
        fr: 'Au moins 1 s pour A et pour B. Désactivé : vote à tout moment.',
    },
    'arena.setupDialog.note': {
        en: 'In the public Arena, A and B must each play for at least 1 second before a vote. Playing the input is optional.',
        fr: "Dans l'Arena publique, A et B doivent chacun être lus au moins 1 seconde avant un vote. La lecture de l'entrée est facultative.",
    },
    'arena.setupDialog.done': {
        en: 'Done',
        fr: 'Terminé',
    },

    'arena.finished.title': {
        en: 'Choices recorded',
        fr: 'Choix enregistrés',
    },
    'arena.finished.text': {
        en: 'Thank you. Your {count} choices were added to this study. They do not change the public leaderboard.',
        fr: 'Merci. Vos {count} choix ont été ajoutés à cette étude. Ils ne changent pas le classement public.',
    },
    'arena.finished.action': {
        en: 'Try the public Arena',
        fr: "Essayer l'Arena publique",
    },
    'arena.number.1': {
        en: 'one',
        fr: 'un',
    },
    'arena.number.2': {
        en: 'two',
        fr: 'deux',
    },
    'arena.number.3': {
        en: 'three',
        fr: 'trois',
    },
    'arena.number.4': {
        en: 'four',
        fr: 'quatre',
    },
    'arena.number.5': {
        en: 'five',
        fr: 'cinq',
    },

    'arena.state.loading': {
        en: 'Loading the comparison…',
        fr: 'Chargement de la comparaison…',
    },
    'arena.state.error': {
        en: 'The comparison did not load.',
        fr: "La comparaison ne s'est pas chargée.",
    },
    'arena.state.retry': {
        en: 'Try again',
        fr: 'Réessayer',
    },
    'arena.state.empty': {
        en: 'No pair to compare right now.',
        fr: 'Aucune paire à comparer pour le moment.',
    },
    'arena.state.studyDone': {
        en: 'This study has all your choices. Thank you.',
        fr: 'Cette étude a tous vos choix. Merci.',
    },
} satisfies Messages;
