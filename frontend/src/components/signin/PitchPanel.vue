<template>
    <section class="pitch-panel theme-dark column no-wrap justify-center bg-canvas">
        <div class="pitch-panel__heading column no-wrap">
            <span class="text-overline text-accent">{{ t('signin.pitch.overline') }}</span>
            <h1 class="text-display-lg">{{ t('signin.pitch.title') }}</h1>
        </div>

        <span class="pitch-panel__waveform" :style="waveformStyle" aria-hidden="true" />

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
import waveform from 'assets/illustrations/pitch-waveform.svg';

// The left half of the sign-in page: what a private studio is for, in four steps.
// The panel keeps the dark colors in both themes (class theme-dark).
const { t } = useI18n();

// The waveform of the design is a picture: the SVG cuts the bars out of a background that
// is red for the played part and grey after it, so both colors come from the theme.
// Quoted: Vite inlines small SVGs as data URLs that contain quotes.
const waveformStyle = {
    maskImage: `url("${waveform}")`,
    WebkitMaskImage: `url("${waveform}")`,
};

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

    // 133 bars, 2 px wide and 4 px apart. The first 48 are the played part: the color
    // changes in the gap after bar 48, at x = 191 of 530.
    &__waveform {
        display: block;
        width: 530px;
        max-width: 100%;
        height: 72px;
        background: linear-gradient(
            to right,
            var(--or-wave-played) calc(100% * 191 / 530),
            var(--or-wave-idle) calc(100% * 191 / 530)
        );
        mask-repeat: no-repeat;
        mask-size: 100% 100%;
        -webkit-mask-repeat: no-repeat;
        -webkit-mask-size: 100% 100%;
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
