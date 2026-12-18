<template>
    <ol class="model-pipeline row no-wrap items-center" :aria-label="t('studio.pipeline.label')">
        <template v-for="(step, index) in steps" :key="step.id">
            <li
                v-if="index > 0"
                class="model-pipeline__link"
                :class="{ 'model-pipeline__link--done': step.done }"
                aria-hidden="true"
            />
            <li class="model-pipeline__step row no-wrap items-center text-label-md">
                <span
                    class="model-pipeline__mark row items-center justify-center"
                    :class="{ 'model-pipeline__mark--done': step.done }"
                    aria-hidden="true"
                >
                    <app-icon v-if="step.done" name="check" :size="12" />
                </span>
                <span :class="step.done ? 'text-default' : 'text-tertiary'">
                    {{ t(`studio.pipeline.${step.id}`) }}
                </span>
                <span class="sr-only">
                    {{ step.done ? t('studio.pipeline.done') : t('studio.pipeline.todo') }}
                </span>
            </li>
        </template>
    </ol>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import AppIcon from 'components/AppIcon.vue';
import type { StudioModel } from 'src/types/studio';

// The four steps of a model version, from the upload to the leaderboard. A done step has a
// green check, and the line before it is green.
const props = defineProps<{
    model: StudioModel;
}>();

const { t } = useI18n();

const steps = computed(() => [
    { id: 'audio', done: props.model.audioUploaded },
    { id: 'metrics', done: props.model.metricsIn },
    { id: 'shared', done: props.model.shared },
    { id: 'published', done: props.model.visibility === 'published' },
]);
</script>

<style scoped lang="scss">
.model-pipeline {
    gap: var(--or-space-8);
    margin: 0;
    padding: 0;
    list-style: none;

    &__step {
        gap: var(--or-space-8);
        white-space: nowrap;
    }

    &__mark {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        border: 1px solid var(--or-border-strong);
        border-radius: var(--or-radius-full);
        color: var(--or-text-on-tone);

        &--done {
            border-color: var(--or-status-success-default);
            background: var(--or-status-success-default);
        }
    }

    &__link {
        flex-shrink: 0;
        width: 32px;
        height: 2px;
        border-radius: var(--or-radius-full);
        background: var(--or-border-default);

        &--done {
            background: var(--or-status-success-default);
        }
    }
}

// Text for screen readers only
.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}
</style>
