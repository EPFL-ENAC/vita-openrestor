<template>
    <article class="take-part column no-wrap bg-surface rounded-lg">
        <div class="row no-wrap items-baseline take-part__head">
            <span class="text-display-xl">{{ number }}</span>
            <span class="text-overline text-tertiary">{{ audience }}</span>
            <app-badge :label="badge" :tone="badgeTone" />
        </div>
        <h3 class="text-h2">{{ title }}</h3>
        <p class="text-body-md text-secondary">{{ text }}</p>
        <div class="row items-start take-part__actions">
            <slot />
        </div>
        <hr class="take-part__divider" />
        <span class="text-overline text-tertiary">{{ t('home.takePart.howItWorks') }}</span>
        <ol class="take-part__steps column no-wrap">
            <li
                v-for="step in steps"
                :key="step.title"
                class="take-part__step row no-wrap items-start border-top-subtle"
            >
                <span class="take-part__bullet" aria-hidden="true" />
                <span class="col column no-wrap take-part__step-text">
                    <span class="text-label-lg">{{ step.title }}</span>
                    <span class="text-body-sm text-secondary">{{ step.text }}</span>
                </span>
            </li>
        </ol>
    </article>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import AppBadge, { type BadgeTone } from 'components/AppBadge.vue';

// One of the two ways to take part: listen and vote, or submit a model.
// The buttons are the default slot.
defineProps<{
    number: string;
    audience: string;
    badge: string;
    badgeTone: BadgeTone;
    title: string;
    text: string;
    steps: { title: string; text: string }[];
}>();

const { t } = useI18n();
</script>

<style scoped lang="scss">
.take-part {
    gap: var(--or-space-20);
    padding: var(--or-space-32);

    &__head {
        gap: var(--or-space-16);
    }

    &__actions {
        gap: var(--or-space-12);
    }

    &__divider {
        width: 100%;
        height: 1px;
        margin: 0;
        border: 0;
        background: var(--or-border-default);
    }

    &__steps {
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__step {
        gap: var(--or-space-8);
        padding: var(--or-space-12) 0;
    }

    &__bullet {
        flex-shrink: 0;
        width: 6px;
        height: 6px;
        margin: var(--or-space-8) var(--or-space-12) 0 0;
        background: var(--or-text-tertiary);
    }

    &__step-text {
        gap: var(--or-space-2);
        min-width: 0;
    }
}
</style>
