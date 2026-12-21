<template>
    <div class="round-list column no-wrap">
        <p v-if="rounds.length === 0" class="round-list__empty text-body-sm text-tertiary">
            {{ emptyText }}
        </p>
        <completed-round-row v-for="round in newestFirst" :key="round.number" :round="round" />
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import CompletedRoundRow from 'components/arena/CompletedRoundRow.vue';
import type { CompletedRound } from 'src/types/arena';

// The confirmed comparisons of a side panel, newest first. The list fills the height its
// panel gives it and scrolls inside it, so a session or a study of 100 rounds keeps the
// panel at the height of the window.

const props = defineProps<{
    rounds: CompletedRound[];
    // Shown when no round is confirmed yet
    emptyText: string;
}>();

const newestFirst = computed(() => [...props.rounds].sort((x, y) => y.number - x.number));
</script>

<style scoped lang="scss">
.round-list {
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;

    &__empty {
        padding: var(--or-space-12) 0;
    }
}
</style>
