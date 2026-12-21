// Fake Arena endpoints backed by src/mocks/arena.json.
// The module also plays the part of the server's memory: confirmed votes and study choices
// stay here until the page reloads. Which studies exist, and which are still open, comes
// from the Studio's copy in ./workspace. Swapping the functions for real HTTP calls later
// only changes this file.
import mock from 'src/mocks/arena.json';
import audio from 'src/mocks/audio.json';
import type {
    ArenaChoice,
    ArenaLane,
    ArenaReveal,
    ArenaRound,
    ArenaSession,
    CompletedRound,
    ComparisonSetup,
    ListenerStudy,
    RevealVersion,
} from 'src/types/arena';
import { peaksFor } from 'src/utils/waveform';
import { respond } from './respond';
import { workspaceStudy } from './workspace';

type MockRound = (typeof mock.rounds)[number];
type MockVersion = MockRound['versions']['a'];

const LANES: ArenaLane[] = ['input', 'a', 'b'];

// What the server remembers. Copies, so the mock file keeps its first state.
const completed = [...(mock.session.completed as CompletedRound[])];
let sessionPoints = completed.length * mock.session.pointsPerRating;

// A study as the server keeps it for the listener
interface StudyRecord {
    setup: ComparisonSetup;
    total: number;
    // Answers the study had before the rounds below
    startChoices: number;
    // Rounds that follow those answers, in order
    rounds: string[];
    choices: CompletedRound[];
}

const studies = new Map<string, StudyRecord>(
    mock.studies.map((study) => [
        study.id,
        {
            setup: study.setup,
            total: study.total,
            startChoices: study.choices.length,
            rounds: study.rounds,
            choices: [...(study.choices as CompletedRound[])],
        },
    ]),
);

// The study of an id. A study made in the Studio that the mock file does not list gets
// every round of the mock, from the first one. A closed study takes no more answers.
function studyRecord(studyId: string): StudyRecord {
    const own = workspaceStudy(studyId);
    if (own && own.status !== 'active') {
        throw new Error(`Listening study "${studyId}" is closed`);
    }
    const known = studies.get(studyId);
    if (known) {
        return known;
    }
    if (!own) {
        throw new Error(`Unknown listening study "${studyId}"`);
    }
    const record: StudyRecord = {
        setup: {
            playInput: own.options.degradedInput,
            allowTie: own.options.allowTie,
            shortListen: own.options.shortListen,
        },
        total: mock.rounds.length,
        startChoices: 0,
        rounds: mock.rounds.map((r) => r.id),
        choices: [],
    };
    studies.set(studyId, record);
    return record;
}

function mockRound(roundId: string): MockRound {
    const round = mock.rounds.find((r) => r.id === roundId);
    if (!round) {
        throw new Error(`Unknown round "${roundId}"`);
    }
    return round;
}

// The blind view of a round: the clip and the audio, no model name
function blindRound(round: MockRound, number: number): ArenaRound {
    return {
        id: round.id,
        number,
        clip: round.clip as ArenaRound['clip'],
        // The demo has one restoration, so A and B play the same file
        audio: { input: audio.degraded, a: audio.restored, b: audio.restored },
        peaks: peaksFor(`arena/${round.id}/blind`),
    };
}

function revealVersion(own: MockVersion, other: MockVersion, delta: number): RevealVersion {
    return {
        model: own.model,
        version: own.version,
        team: own.team,
        metrics: [
            // SI-SDR: higher is better. Log-mel distance: lower is better.
            {
                label: 'SI-SDR',
                value: own.siSdr,
                decimals: 2,
                unit: 'dB',
                better: own.siSdr > other.siSdr,
            },
            {
                label: 'Log-mel',
                value: own.logMel,
                decimals: 2,
                unit: '',
                better: own.logMel < other.logMel,
            },
        ],
        rating: own.rating,
        ratingDelta: delta,
        listenerShare: own.listenerShare,
    };
}

// How a vote moves the two ratings: the picked version gains what the other loses
function ratingDeltas(choice: ArenaChoice, step: number): Record<'a' | 'b', number> {
    const deltas = { a: 0, b: 0 };
    if (choice === 'a') {
        deltas.a = step;
        deltas.b = -step;
    }
    if (choice === 'b') {
        deltas.a = -step;
        deltas.b = step;
    }
    return deltas;
}

// GET /arena/session: the listener's level and the comparisons confirmed in this session
export function fetchArenaSession(): Promise<ArenaSession> {
    const session: ArenaSession = {
        profile: mock.session.profile as ArenaSession['profile'],
        pointsPerRating: mock.session.pointsPerRating,
        points: sessionPoints,
        completed,
    };
    return respond(session);
}

// GET /arena/rounds/next: the next pair to compare, without the model names
export function fetchNextRound(): Promise<ArenaRound> {
    const number = completed.length + 1;
    const index = (number - mock.firstRoundNumber) % mock.rounds.length;
    const round = mock.rounds[(index + mock.rounds.length) % mock.rounds.length];
    if (!round) {
        throw new Error('The mock has no round');
    }
    return respond(blindRound(round, number));
}

// GET /arena/rounds/:roundId: one pair, without the model names. The home page votes on
// a known round, so the Arena opens that round and not the next one.
// async, so an unknown round reaches the caller as a rejected promise.
export async function fetchRound(roundId: string): Promise<ArenaRound> {
    return await respond(blindRound(mockRound(roundId), completed.length + 1));
}

// POST /arena/rounds/:roundId/vote: records the vote and reveals the two versions.
// async, so an unknown round reaches the caller as a rejected promise.
export async function confirmVote(roundId: string, choice: ArenaChoice): Promise<ArenaReveal> {
    const round = mockRound(roundId);
    const { a, b } = round.versions;
    const deltas = ratingDeltas(choice, round.ratingStep);
    sessionPoints += mock.session.pointsPerRating;
    completed.unshift({
        number: completed.length + 1,
        clipTitle: round.clip.title,
        choice,
        listenerSplit: [a.listenerShare, b.listenerShare],
    });
    const reveal: ArenaReveal = {
        roundId,
        choice,
        pointsEarned: mock.session.pointsPerRating,
        sessionPoints,
        versions: { a: revealVersion(a, b, deltas.a), b: revealVersion(b, a, deltas.b) },
        peaks: Object.fromEntries(
            LANES.map((lane) => [lane, peaksFor(`arena/${roundId}/${lane}`)]),
        ) as ArenaReveal['peaks'],
    };
    return await respond(reveal);
}

function listenerStudy(studyId: string): ListenerStudy {
    const study = studyRecord(studyId);
    const { choices } = study;
    const nextRoundId = study.rounds[choices.length - study.startChoices];
    return {
        id: studyId,
        setup: study.setup,
        total: study.total,
        choices,
        comparison:
            nextRoundId === undefined
                ? null
                : blindRound(mockRound(nextRoundId), choices.length + 1),
    };
}

// GET /studies/:studyId/listener: the study as an invited listener sees it
export async function fetchListenerStudy(studyId: string): Promise<ListenerStudy> {
    return await respond(listenerStudy(studyId));
}

// POST /studies/:studyId/choices: records the answer to the current comparison and
// returns the study with the next comparison
export async function sendStudyChoice(
    studyId: string,
    choice: ArenaChoice,
): Promise<ListenerStudy> {
    const { comparison } = listenerStudy(studyId);
    const { choices } = studyRecord(studyId);
    if (!comparison) {
        throw new Error(`Listening study "${studyId}" has no open comparison`);
    }
    choices.push({
        number: comparison.number,
        clipTitle: comparison.clip.title,
        choice,
        listenerSplit: null,
    });
    return await respond(listenerStudy(studyId));
}
