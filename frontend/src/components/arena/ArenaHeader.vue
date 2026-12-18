<template>
    <header class="arena-header column no-wrap">
        <div class="row items-end">
            <div class="arena-header__titles column no-wrap">
                <span class="arena-pre text-overline text-accent">{{ eyebrow }}</span>
                <h1 class="text-h1">{{ title }}</h1>
            </div>
            <q-space />
            <div class="arena-header__tools row no-wrap items-center">
                <app-toggle
                    :model-value="arena.loudnessMatched"
                    :label="t('arena.loudness')"
                    @update:model-value="onLoudness"
                />
                <app-button
                    v-if="arena.mode === 'public'"
                    size="sm"
                    icon="sliders"
                    :label="t('arena.setup.open')"
                    @click="emit('setup')"
                />
            </div>
        </div>

        <div v-if="arena.round" class="arena-header__credit row items-center">
            <span class="text-label-lg">{{ arena.round.clip.title }}</span>
            <span class="arena-pre text-body-sm text-secondary">
                {{
                    t('arena.credit.line', {
                        artist: arena.round.clip.artist,
                        licence: arena.round.clip.licence,
                    })
                }}
            </span>
            <app-badge
                :label="arena.round.clip.dataset.name"
                class="arena-header__dataset"
                :class="`arena-header__dataset--${datasetTone}`"
            />
            <q-space />
            <span class="text-body-sm text-tertiary">{{ hint }}</span>
        </div>
    </header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppBadge from 'components/AppBadge.vue';
import AppButton from 'components/AppButton.vue';
import AppToggle from 'components/AppToggle.vue';
import { useNotice } from 'src/composables/useNotice';
import { datasetById } from 'src/constants/datasets';
import { useArenaStore } from 'src/stores/arena';

// Title of the comparison, the loudness switch and the setup button, then the credit of the clip
const emit = defineEmits<{ setup: [] }>();

const { t } = useI18n();
const notice = useNotice();
const arena = useArenaStore();

const eyebrow = computed(() => {
    const round = arena.round;
    if (!round) {
        return t('arena.eyebrow.arena');
    }
    if (arena.study) {
        return t('arena.eyebrow.study', { n: round.number, total: arena.study.total });
    }
    if (arena.reveal) {
        return t('arena.eyebrow.confirmed', { n: round.number });
    }
    return t('arena.eyebrow.round', { n: round.number });
});

const title = computed(() => (arena.reveal ? t('arena.title.reveal') : t('arena.title.vote')));

const hint = computed(() =>
    arena.reveal
        ? t('arena.credit.review')
        : t('arena.credit.repeats', { seconds: arena.round?.clip.durationSeconds ?? 0 }),
);

// The dot of the badge takes the color of the dataset
const datasetTone = computed(() =>
    arena.round ? datasetById(arena.round.clip.dataset.id).tone : 'live',
);

// The demo audio has one loudness, so the switch changes nothing that can be heard
function onLoudness(value: boolean) {
    arena.loudnessMatched = value;
    notice.preview();
}
</script>

<style scoped lang="scss">
.arena-header {
    gap: var(--or-space-24);

    &__titles {
        gap: var(--or-space-8);
    }

    &__tools {
        gap: var(--or-space-16);
    }

    &__credit {
        gap: var(--or-space-12);
    }

    @each $tone in ('simple', 'multiple', 'live') {
        &__dataset--#{$tone} :deep(.app-badge__dot) {
            background: var(--or-dataset-#{$tone}-default);
        }
    }
}

// Texts with a bullet keep the two spaces on each side of it, as in the design
.arena-pre {
    white-space: pre-wrap;
}
</style>
