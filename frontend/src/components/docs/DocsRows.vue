<template>
    <div class="column no-wrap">
        <div
            v-for="row in rows"
            :key="row.term"
            class="docs-rows__row row no-wrap items-start border-top-subtle"
        >
            <span class="docs-rows__term text-label-md">{{ row.term }}</span>
            <div class="col docs-rows__value">
                <placeholder-chip v-if="row.placeholder" :label="row.placeholder" />
                <span v-else class="text-body-md text-secondary">{{ row.text }}</span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import PlaceholderChip from './PlaceholderChip.vue';

// A list of terms with their explanation, one row each, with a line above each row.
// A row whose content is not known yet shows a placeholder chip in place of the text.
export interface DocsRow {
    term: string;
    text?: string;
    placeholder?: string;
}

defineProps<{
    rows: DocsRow[];
}>();
</script>

<style scoped lang="scss">
.docs-rows {
    &__row {
        gap: var(--or-space-24);
        padding: var(--or-space-12) 0;
    }

    &__term {
        flex-shrink: 0;
        width: 190px;
    }

    &__value {
        min-width: 0;
    }
}
</style>
