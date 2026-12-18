<template>
    <div class="model-pairs column no-wrap">
        <ul class="model-pairs__list column no-wrap">
            <li
                v-for="item in visibleItems"
                :key="item.clip.id"
                class="model-pairs__row row no-wrap items-center border-bottom-subtle"
            >
                <play-button
                    size="sm"
                    tone="neutral"
                    :label="t('model.pair.play', { clip: item.clip.title })"
                    @click="emit('play', item.index)"
                />
                <span class="model-pairs__number text-numeric-md text-tertiary">{{
                    item.number
                }}</span>
                <div class="col column no-wrap model-pairs__text">
                    <span class="text-label-lg ellipsis">{{ item.clip.title }}</span>
                    <span class="text-body-sm text-secondary ellipsis">
                        {{
                            t('model.pair.attribution', {
                                source: item.clip.source,
                                licence: item.clip.licence,
                            })
                        }}
                    </span>
                </div>
                <waveform-bars class="model-pairs__wave" :peaks="item.peaks" :height="28" />
                <span class="text-numeric-md text-tertiary">{{ item.duration }}</span>
                <a
                    :href="item.clip.sourceUrl"
                    target="_blank"
                    rel="noopener"
                    class="model-pairs__source row items-center text-tertiary"
                    :aria-label="t('model.pair.openSource', { clip: item.clip.title })"
                >
                    <app-icon name="external" :size="16" />
                </a>
            </li>
        </ul>

        <div v-if="items.length > COLLAPSED" class="row">
            <app-button
                :icon="toggleIcon"
                :label="toggleLabel"
                :aria-expanded="expanded"
                @click="expanded = !expanded"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppIcon from 'components/AppIcon.vue';
import PlayButton from 'components/PlayButton.vue';
import WaveformBars from 'components/WaveformBars.vue';
import type { ModelClip } from 'src/types/models';
import { formatClock } from 'src/utils/time';
import { peaksFor } from 'src/utils/waveform';

// The other listening pairs of the track, below the featured one. The list shows five rows
// until "Show all pairs".
const props = defineProps<{
    // The pairs to list, each with its 0-based place among the pairs of the track
    items: { clip: ModelClip; index: number }[];
    // Number of pairs of the track, the featured one included
    count: number;
}>();

const emit = defineEmits<{ play: [index: number] }>();

const { t } = useI18n();

// Rows before "Show all pairs"
const COLLAPSED = 5;

const expanded = ref(false);

const visibleItems = computed(() =>
    props.items.slice(0, expanded.value ? props.items.length : COLLAPSED).map((item) => ({
        ...item,
        // Two digits, as the design numbers the pairs: 02
        number: String(item.index + 1).padStart(2, '0'),
        peaks: peaksFor(item.clip.id),
        duration: formatClock(item.clip.durationSeconds),
    })),
);

const toggleIcon = computed(() => (expanded.value ? 'arrow-up' : 'chevron-down'));
const toggleLabel = computed(() =>
    expanded.value ? t('model.pairs.showFewer') : t('model.pairs.showAll', { count: props.count }),
);
</script>

<style scoped lang="scss">
.model-pairs {
    gap: var(--or-space-20);

    &__list {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__row {
        gap: var(--or-space-16);
        padding: var(--or-space-12) var(--or-space-8);
    }

    &__number {
        flex-shrink: 0;
        width: 24px;
    }

    &__text {
        min-width: 0;
    }

    &__wave {
        flex: 0 1 360px;
    }

    &__source {
        flex-shrink: 0;

        &:hover {
            color: var(--or-text-primary) !important;
        }
    }
}
</style>
