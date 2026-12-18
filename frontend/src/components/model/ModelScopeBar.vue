<template>
    <div class="model-scope row no-wrap items-start">
        <span class="model-scope__label row items-center text-label-md text-secondary">
            {{ t('model.scope.label') }}
        </span>
        <div
            class="model-scope__chips col row items-center"
            role="group"
            :aria-label="t('model.scope.label')"
        >
            <app-chip
                :label="t('model.scope.overall')"
                :selected="modelValue === OVERALL_SCOPE"
                @click="emit('update:modelValue', OVERALL_SCOPE)"
            />
            <app-chip
                v-for="scope in visibleScopes"
                :key="scope.id"
                :label="scope.name"
                :selected="scope.id === modelValue"
                @click="emit('update:modelValue', scope.id)"
            />
            <app-chip
                v-if="hiddenCount > 0"
                :label="t('model.scope.more', { count: hiddenCount })"
                :aria-expanded="false"
                @click="expanded = true"
            />
            <app-chip
                v-else-if="expanded"
                :label="t('model.scope.fewer')"
                :aria-expanded="true"
                @click="expanded = false"
            />
        </div>
        <app-button
            size="sm"
            icon="chart"
            :label="t('model.metrics.viewAll', { count: metricCount })"
            @click="emit('viewAll')"
        />
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import AppButton from 'components/AppButton.vue';
import AppChip from 'components/AppChip.vue';
import { OVERALL_SCOPE, type ResultScope } from 'src/types/models';

// Chooses the degradation class of the results on the card: every class together, or one
// class. The row shows the first classes; "+N more" shows the rest.
const props = defineProps<{
    // Id of the selected scope
    modelValue: string;
    scopes: ResultScope[];
    metricCount: number;
}>();

const emit = defineEmits<{ 'update:modelValue': [scopeId: string]; viewAll: [] }>();

const { t } = useI18n();

// Classes in the row before "+N more"
const PINNED = 7;

const expanded = ref(false);

// A selected class always stays in the row, also after "Show fewer"
const visibleScopes = computed(() => {
    if (expanded.value) {
        return props.scopes;
    }
    return props.scopes.filter((scope, index) => index < PINNED || scope.id === props.modelValue);
});
const hiddenCount = computed(() => props.scopes.length - visibleScopes.value.length);
</script>

<style scoped lang="scss">
.model-scope {
    gap: var(--or-space-8);

    // Same height as a chip, so the label centers on the first line of chips
    &__label {
        flex-shrink: 0;
        height: 32px;
    }

    &__chips {
        gap: var(--or-space-8);
        min-width: 0;
    }
}
</style>
