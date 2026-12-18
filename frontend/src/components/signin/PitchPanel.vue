<template>
    <section class="pitch-panel theme-dark column no-wrap justify-center bg-canvas">
        <div class="pitch-panel__heading column no-wrap">
            <span class="text-overline text-accent">{{ t('signin.pitch.overline') }}</span>
            <h1 class="text-display-lg">{{ t('signin.pitch.title') }}</h1>
        </div>

        <waveform-bars
            class="pitch-panel__waveform"
            :peaks="PITCH_WAVEFORM_PEAKS"
            :progress="PITCH_WAVEFORM_PROGRESS"
            :height="PITCH_WAVEFORM_HEIGHT"
            played="accent"
            rest="idle"
        />

        <ol class="pitch-panel__steps column no-wrap">
            <li
                v-for="(step, index) in steps"
                :key="step"
                class="pitch-panel__step row no-wrap items-start border-top-default"
            >
                <span class="pitch-panel__number text-numeric-md text-accent" aria-hidden="true">
                    {{ String(index + 1).padStart(2, '0') }}
                </span>
                <span class="col text-body-md">{{ step }}</span>
            </li>
        </ol>
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import WaveformBars from 'components/WaveformBars.vue';
import {
    PITCH_WAVEFORM_HEIGHT,
    PITCH_WAVEFORM_PEAKS,
    PITCH_WAVEFORM_PROGRESS,
} from './pitchWaveform';

// The left half of the sign-in page: what a private studio is for, in four steps.
// The panel keeps the dark colors in both themes (class theme-dark).
const { t } = useI18n();

const steps = computed(() => [
    t('signin.pitch.step1'),
    t('signin.pitch.step2'),
    t('signin.pitch.step3'),
    t('signin.pitch.step4'),
]);
</script>

<style scoped lang="scss">
.pitch-panel {
    flex-shrink: 0;
    gap: var(--or-space-32);
    width: 660px;
    padding: var(--or-space-64);

    &__heading {
        gap: var(--or-space-16);
    }

    &__waveform {
        width: 532px;
        max-width: 100%;
    }

    &__steps {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__step {
        gap: var(--or-space-16);
        padding: var(--or-space-12) 0;
    }

    &__number {
        flex-shrink: 0;
        width: 28px;
    }
}
</style>
