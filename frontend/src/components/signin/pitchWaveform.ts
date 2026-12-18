// The waveform of the sign-in panel, as drawn in the design: the height of each of its
// 133 bars, in px, for a 72 px tall lane. The first 48 bars are the played part.
const BAR_HEIGHTS = [
    24, 19, 30, 17, 19, 11, 18, 22, 25, 13, 26, 30, 30, 30, 23, 19, 26, 15, 37, 14, 27, 27, 12, 13,
    22, 22, 9, 29, 18, 26, 39, 39, 16, 11, 16, 28, 30, 20, 18, 24, 11, 29, 16, 21, 14, 21, 18, 19,
    16, 27, 16, 22, 24, 10, 12, 27, 47, 45, 29, 14, 26, 15, 17, 18, 16, 12, 15, 9, 30, 24, 25, 24,
    19, 27, 28, 13, 19, 24, 17, 23, 50, 29, 10, 25, 29, 26, 22, 29, 40, 25, 17, 14, 26, 24, 21, 25,
    27, 22, 26, 23, 11, 18, 25, 17, 30, 37, 23, 27, 28, 27, 30, 27, 26, 28, 56, 55, 27, 20, 10, 11,
    13, 18, 54, 62, 16, 9, 27, 22, 11, 28, 24, 17, 20,
];

export const PITCH_WAVEFORM_HEIGHT = 72;
const PLAYED_BARS = 48;

// 0..1 values for WaveformBars
export const PITCH_WAVEFORM_PEAKS = BAR_HEIGHTS.map((height) => height / PITCH_WAVEFORM_HEIGHT);
export const PITCH_WAVEFORM_PROGRESS = PLAYED_BARS / BAR_HEIGHTS.length;
