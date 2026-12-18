<template>
    <article class="model-card column no-wrap bg-canvas border-default rounded-xl">
        <div class="model-card__top row items-center">
            <play-button
                v-if="model.preview"
                size="lg"
                :playing="playing"
                :label="playLabel"
                @click="emit('play')"
            />
            <button
                v-else
                type="button"
                class="model-card__upload plain-button row items-center justify-center"
                :aria-label="t('studio.action.uploadResults')"
                @click="notice.preview()"
            >
                <app-icon name="upload" :size="22" />
            </button>

            <div class="model-card__identity col column no-wrap">
                <span class="text-overline text-tertiary">
                    {{ track.name }}
                    <span class="model-card__bullet" aria-hidden="true">•</span>
                    {{ updatedText }}
                </span>
                <div class="model-card__name row items-center">
                    <h2 class="text-h2">{{ model.name }}</h2>
                    <span class="text-numeric-lg text-tertiary">{{ model.version }}</span>
                    <app-badge
                        :label="t(`studio.card.${model.visibility}`)"
                        :tone="isPublished ? 'success' : 'neutral'"
                    />
                </div>
                <p class="text-body-md text-secondary">{{ t(`studio.card.about.${stage}`) }}</p>
            </div>

            <studio-figure
                class="model-card__figure"
                :label="t(`studio.card.${model.coverage.unit}`)"
                :value="coverageText"
                :tone="complete ? 'default' : 'warning'"
            />
            <studio-figure
                class="model-card__figure"
                :label="t('studio.card.metrics')"
                :value="metricsText"
                :tone="model.metricsIn ? 'default' : 'warning'"
            />
            <studio-figure
                v-if="isPublished"
                class="model-card__figure"
                :label="t('studio.card.rating')"
                :value="ratingText"
                :note="t('studio.votes', model.publicVotes)"
            />
            <studio-figure
                v-else
                class="model-card__figure"
                :label="t('studio.card.studyVotes')"
                :value="studyVotesText"
                :note="activeStudiesText"
            />
        </div>

        <div class="model-card__progress row items-center bg-surface rounded-lg">
            <model-pipeline :model="model" />
            <q-space />
            <span class="text-body-sm text-secondary">{{ noteText }}</span>
        </div>

        <model-card-actions
            :model="model"
            @share="emit('share')"
            @study="emit('study')"
            @publish="emit('publish')"
            @unpublish="emit('unpublish')"
            @delete="emit('delete')"
        />
    </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppBadge from 'components/AppBadge.vue';
import AppIcon from 'components/AppIcon.vue';
import PlayButton from 'components/PlayButton.vue';
import ModelCardActions from 'components/studio/ModelCardActions.vue';
import ModelPipeline from 'components/studio/ModelPipeline.vue';
import StudioFigure from 'components/studio/StudioFigure.vue';
import { dayText } from 'components/studio/dates';
import { useNotice } from 'src/composables/useNotice';
import { TRACKS } from 'src/constants/datasets';
import type { StudioModel } from 'src/types/studio';

// One model version in the list of the Studio: what it is, how far its results are, and
// what the owner can do with it.
const props = defineProps<{
    model: StudioModel;
    // The server's date, to write "updated today"
    today: string;
    // The preview clip of this card plays in the player bar
    playing: boolean;
}>();

const emit = defineEmits<{
    play: [];
    share: [];
    study: [];
    publish: [];
    unpublish: [];
    delete: [];
}>();

const { t, locale } = useI18n();
const notice = useNotice();

const label = computed(() => `${props.model.name} ${props.model.version}`);
const isPublished = computed(() => props.model.visibility === 'published');
const hasResults = computed(() => props.model.audioUploaded && props.model.metricsIn);
const complete = computed(() => props.model.coverage.done === props.model.coverage.total);

const track = computed(() => {
    const found = TRACKS.find((item) => item.id === props.model.trackId);
    if (!found) {
        throw new Error(`Unknown track "${props.model.trackId}"`);
    }
    return found;
});

// Where the version stands, for the sentence under its name
const stage = computed(() => {
    if (isPublished.value) {
        return 'published';
    }
    if (!hasResults.value) {
        return 'empty';
    }
    return props.model.shared ? 'shared' : 'private';
});

const updatedText = computed(() =>
    dayText(props.model.updatedAt, props.today, locale.value, {
        today: t('studio.card.updatedToday'),
        on: (date) => t('studio.card.updated', { date }),
    }),
);

const playLabel = computed(() =>
    t(props.playing ? 'studio.card.pausePreview' : 'studio.card.play', { model: label.value }),
);

const coverageText = computed(() =>
    t('studio.fraction', { done: props.model.coverage.done, total: props.model.coverage.total }),
);
const metricsText = computed(() =>
    t(props.model.metricsIn ? 'studio.card.metricsComputed' : 'studio.card.metricsPending'),
);
const ratingText = computed(() => String(props.model.rating ?? t('studio.card.notRated')));
const studyVotesText = computed(() =>
    props.model.studyVotes > 0 ? String(props.model.studyVotes) : t('studio.card.noStudyVotes'),
);
const activeStudiesText = computed(() =>
    props.model.activeStudies > 0
        ? t('studio.card.activeStudies', props.model.activeStudies)
        : undefined,
);

// What the owner can do next, at the end of the progress line
const noteText = computed(() => {
    const { rank } = props.model;
    if (isPublished.value && rank) {
        return t('studio.card.note.rank', { rank: rank.position, view: rank.view });
    }
    if (isPublished.value) {
        return t('studio.card.note.unranked');
    }
    if (!hasResults.value) {
        return t('studio.card.note.upload');
    }
    return complete.value ? t('studio.card.note.ready') : t('studio.card.note.incomplete');
});
</script>

<style scoped lang="scss">
.model-card {
    gap: var(--or-space-20);
    padding: var(--or-space-24);

    &__top {
        gap: var(--or-space-20);
    }

    // Stands in for the play button while the version has no audio
    &__upload {
        flex-shrink: 0;
        width: 64px;
        height: 64px;
        border: 1px dashed var(--or-border-strong);
        border-radius: var(--or-radius-full);
        color: var(--or-text-primary);
    }

    &__identity {
        gap: var(--or-space-4);
        min-width: 280px;
    }

    &__bullet {
        margin: 0 var(--or-space-4);
    }

    &__name {
        gap: var(--or-space-8);
    }

    &__figure {
        flex-shrink: 0;
        width: 150px;
    }

    &__progress {
        gap: var(--or-space-12);
        padding: var(--or-space-12) var(--or-space-16);
    }
}
</style>
