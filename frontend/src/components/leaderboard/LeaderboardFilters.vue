<template>
    <div class="leaderboard-filters row items-end">
        <div class="column no-wrap leaderboard-filters__group">
            <span id="leaderboard-track-label" class="text-label-md text-secondary">
                {{ t('leaderboard.filters.track') }}
            </span>
            <div
                class="row no-wrap items-center leaderboard-filters__chips"
                role="group"
                aria-labelledby="leaderboard-track-label"
            >
                <app-chip
                    v-for="option in tracks"
                    :key="option"
                    :label="t(TRACK_LABELS[option])"
                    :selected="option === track"
                    @click="emit('update:track', option)"
                />
            </div>
        </div>

        <app-select
            v-if="degradationOptions.length > 0"
            class="leaderboard-filters__degradation"
            :model-value="degradation"
            :options="degradationOptions"
            :label="t('leaderboard.filters.degradation')"
            @update:model-value="(value) => emit('update:degradation', value)"
        />

        <app-input
            class="leaderboard-filters__find"
            type="search"
            icon="search"
            :model-value="find"
            :label="t('leaderboard.filters.find')"
            :placeholder="t('leaderboard.filters.findPlaceholder')"
            @update:model-value="(value) => emit('update:find', value)"
        />

        <div class="row no-wrap items-center leaderboard-filters__toggle">
            <app-toggle
                :model-value="latestOnly"
                :label="t('leaderboard.filters.latestOnly')"
                @update:model-value="(value) => emit('update:latestOnly', value)"
            />
        </div>

        <q-space />

        <slot />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppChip from 'components/AppChip.vue';
import AppInput from 'components/AppInput.vue';
import AppSelect from 'components/AppSelect.vue';
import AppToggle from 'components/AppToggle.vue';
import type { DegradationClass, TrackFilter } from 'src/types/leaderboard';

// The filter row of a leaderboard: track, degradation class, a text to find, and the
// "latest version only" switch. The buttons on the right are the default slot.
const props = defineProps<{
    tracks: TrackFilter[];
    track: TrackFilter;
    // Classes of the dataset. Empty: the dataset has no classes and the field is left out.
    degradations: DegradationClass[];
    degradation: string;
    find: string;
    latestOnly: boolean;
}>();

const emit = defineEmits<{
    'update:track': [track: TrackFilter];
    'update:degradation': [id: string];
    'update:find': [text: string];
    'update:latestOnly': [value: boolean];
}>();

const { t } = useI18n();

const TRACK_LABELS = {
    'ssi+ssb': 'leaderboard.track.both',
    ssi: 'leaderboard.track.ssi',
    ssb: 'leaderboard.track.ssb',
    smb: 'leaderboard.track.smb',
    lr: 'leaderboard.track.lr',
} as const satisfies Record<TrackFilter, string>;

// "Overall" weights every class equally; then the classes, in the order of the dataset
const degradationOptions = computed(() => {
    if (props.degradations.length === 0) {
        return [];
    }
    return [
        { value: 'overall', label: t('leaderboard.filters.overall') },
        ...props.degradations.map((d) => ({ value: d.id, label: d.name })),
    ];
});
</script>

<style scoped lang="scss">
.leaderboard-filters {
    gap: var(--or-space-16);

    &__group {
        gap: var(--or-space-4);
    }

    &__chips {
        gap: var(--or-space-4);
        height: 40px;
    }

    &__degradation {
        width: 200px;
    }

    &__find {
        width: 190px;
    }

    &__toggle {
        height: 40px;
    }
}
</style>
