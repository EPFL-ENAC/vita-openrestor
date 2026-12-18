<template>
    <span class="leaderboard-head row justify-end" role="columnheader" :aria-sort="ariaSort">
        <button
            v-if="sortable"
            type="button"
            class="leaderboard-head__button plain-button text-overline text-right"
            :class="sorted ? 'text-default' : 'text-tertiary'"
            :aria-label="t('leaderboard.table.sortBy', { column: label })"
            @click="emit('sort')"
        >
            {{ text }}
            <app-icon v-if="sorted" :name="sortIcon" :size="12" class="leaderboard-head__icon" />
        </button>
        <span v-else class="text-overline text-tertiary text-right">{{ text }}</span>
    </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import type { LeaderboardSort } from 'src/types/leaderboard';

// Header of a number column of the leaderboard table, right-aligned like its values.
// A click sorts the table by the column; the sorted column shows an arrow icon.
const props = defineProps<{
    label: string;
    // ↑ or ↓ after the label: which way is better. null: nothing.
    glyph: string | null;
    sortable: boolean;
    sortKey: string;
    sort: LeaderboardSort | undefined;
}>();

const emit = defineEmits<{ sort: [] }>();

const { t } = useI18n();

const text = computed(() => (props.glyph ? `${props.label} ${props.glyph}` : props.label));
const sorted = computed(() => props.sortable && props.sort?.key === props.sortKey);
const sortIcon = computed(() => (props.sort?.descending ? 'arrow-down' : 'arrow-up'));
const ariaSort = computed(() => {
    if (!sorted.value) {
        return undefined;
    }
    return props.sort?.descending ? 'descending' : 'ascending';
});
</script>

<style scoped lang="scss">
.leaderboard-head {
    min-width: 0;

    &__button:hover {
        color: var(--or-text-primary) !important;
    }

    &__icon {
        margin-left: var(--or-space-2);
        vertical-align: -1px;
    }
}
</style>
