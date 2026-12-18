<template>
    <section class="split-list column no-wrap">
        <h3 class="text-label-md text-secondary">{{ t('datasets.splits.title') }}</h3>
        <div
            v-for="split in splits"
            :key="split.id"
            class="split-list__row row no-wrap items-center border-bottom-subtle"
        >
            <span class="split-list__name text-label-md">
                {{ t(`datasets.split.${split.id}.name`) }}
            </span>
            <span class="split-list__count text-numeric-md text-secondary">
                {{ countOf(split) }}
            </span>
            <span class="col text-body-sm text-secondary">
                {{ t(`datasets.split.${split.id}.use`) }}
            </span>
            <button
                type="button"
                class="split-list__download plain-button text-secondary"
                :aria-label="
                    t('datasets.splits.download', { split: t(`datasets.split.${split.id}.name`) })
                "
                @click="notice.preview()"
            >
                <app-icon name="download" :size="16" />
            </button>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import { useNotice } from 'src/composables/useNotice';
import type { DatasetSplit } from 'src/types/datasets';
import { formatNumber } from 'src/utils/format';

// The splits of one dataset: name, size and what each one is for.
// The download icons have no file behind them in the design preview.
defineProps<{
    splits: DatasetSplit[];
}>();

const { t, locale } = useI18n();
const notice = useNotice();

// "19,279 clips", or "separate" for a split whose size is not published
function countOf(split: DatasetSplit): string {
    if (split.clipCount === null) {
        return t('datasets.splits.separate');
    }
    return t('datasets.splits.clips', { count: formatNumber(split.clipCount, locale.value) });
}
</script>

<style scoped lang="scss">
.split-list {
    &__row {
        gap: var(--or-space-12);
        padding: var(--or-space-8) 0;
    }

    &__name {
        flex: 0 0 86px;
    }

    &__count {
        flex: 0 0 112px;
    }

    &__download {
        flex-shrink: 0;
        height: 16px;
    }
}
</style>
