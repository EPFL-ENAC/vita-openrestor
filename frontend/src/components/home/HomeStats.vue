<template>
    <div class="home-stats row justify-between border-top-default border-bottom-default">
        <stat-block
            v-for="stat in items"
            :key="stat.label"
            :label="stat.label"
            :value="stat.value"
            :note="stat.note"
        />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import StatBlock from 'components/StatBlock.vue';
import { formatNumber } from 'src/utils/format';
import type { HomeStats } from 'src/types/home';

// The benchmark in numbers, in one strip
const props = defineProps<{
    stats: HomeStats;
}>();

const { t, locale } = useI18n();

const items = computed(() => {
    const s = props.stats;
    const n = (value: number) => formatNumber(value, locale.value);
    return [
        {
            label: t('home.stats.datasets'),
            value: n(s.datasets),
            note: t('home.stats.datasetsNote', { version: s.datasetsVersion }),
        },
        { label: t('home.stats.tracks'), value: n(s.tracks), note: t('home.stats.tracksNote') },
        {
            label: t('home.stats.classes'),
            value: n(s.degradationClasses),
            note: t('home.stats.classesNote'),
        },
        {
            label: t('home.stats.testClips'),
            value: n(s.testClipsPerClass),
            note: t('home.stats.testClipsNote'),
        },
        {
            label: t('home.stats.versions'),
            value: n(s.publishedVersions),
            note: t('home.stats.versionsNote', { count: s.ratedVersions }),
        },
        { label: t('home.stats.votes'), value: n(s.blindVotes), note: t('home.stats.votesNote') },
    ];
});
</script>

<style scoped lang="scss">
.home-stats {
    gap: var(--or-space-24);
    padding: var(--or-space-24) 0;
}
</style>
