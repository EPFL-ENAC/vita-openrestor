const PEAK_COUNT = 240;

// Deterministic placeholder waveform, seeded by a string: the same clip always gets the same
// bars. Values are 0..1. A real waveform, computed from the audio, will replace it.
export function peaksFor(seed: string): number[] {
    let state = [...seed].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 4294967296, 7);
    const next = () => {
        state = (state * 1664525 + 1013904223) % 4294967296;
        return state / 4294967296;
    };
    return Array.from({ length: PEAK_COUNT }, () => 0.12 + 0.78 * next() ** 2);
}
